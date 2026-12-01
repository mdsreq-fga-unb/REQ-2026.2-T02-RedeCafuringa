#!/usr/bin/env bash
# Aplica uma versão publicada (tag vX.Y.Z) no servidor de produção.
#
# Uso: deploy.sh <X.Y.Z>
# Pela chave SSH do pipeline, a versão chega em SSH_ORIGINAL_COMMAND. No
# servidor, instale uma cópia fora do repositório (pertencente ao root) e
# aponte a chave para ela; veja docs/visao/arquitetura/backend/operacao.md.
#
# Ordem: confere a tag, faz backup, baixa as imagens, sobe, sincroniza os
# índices e testa. Se falhar depois de trocar os containers, volta para a
# versão anterior. A volta NÃO desfaz mudanças nos dados nem nos índices.
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/rede-cafuringa}"
DEPLOY_BACKUP_DIR="${DEPLOY_BACKUP_DIR:-$HOME/backups-pre-deploy}"
DEPLOY_DIR="$APP_DIR/backend/deploy"
ENV_FILE="$DEPLOY_DIR/.env"

log() { printf '==> %s\n' "$*"; }
die() {
  printf 'erro: %s\n' "$*" >&2
  exit 1
}

compose() {
  docker compose -f "$DEPLOY_DIR/docker-compose.prod.yml" --env-file "$ENV_FILE" "$@"
}

# Lê uma variável do .env sem executar o arquivo (valores podem ter espaços e <>).
env_value() {
  local value
  value="$(sed -n "s/^$1=//p" "$ENV_FILE" | tail -1)"
  value="${value%$'\r'}"
  if [[ "$value" =~ ^\'(.*)\'$ || "$value" =~ ^\"(.*)\"$ ]]; then
    value="${BASH_REMATCH[1]}"
  fi
  printf '%s' "$value"
}

set_image_tag() {
  if grep -q '^IMAGE_TAG=' "$ENV_FILE"; then
    sed -i "s/^IMAGE_TAG=.*/IMAGE_TAG=$1/" "$ENV_FILE"
  else
    printf 'IMAGE_TAG=%s\n' "$1" >>"$ENV_FILE"
  fi
}

# Se a consulta falhar, para: tratar como "nada no ar" pularia o backup.
running() {
  local ids
  ids="$(compose ps --status running -q "$1")" ||
    die "não foi possível consultar os containers; nada foi alterado"
  [[ -n "$ids" ]]
}

backup() {
  log "backup antes do deploy"
  local name
  (
    for name in MONGO_ROOT_USER MONGO_ROOT_PASSWORD MONGO_DB \
      BACKUP_RETENTION_DAYS BACKUP_AGE_RECIPIENT BACKUP_OCI_BUCKET; do
      export "$name=$(env_value "$name")"
    done
    export MONGO_BACKUP_DIR="$DEPLOY_BACKUP_DIR"
    export ENV_FILE COMPOSE_FILE="$DEPLOY_DIR/docker-compose.prod.yml"
    bash "$DEPLOY_DIR/backup/backup.sh"
  )
}

# O Caddyfile é um arquivo montado sozinho: o container só enxerga a versão
# nova se for recriado.
start() {
  compose up -d --wait --wait-timeout 180 --remove-orphans &&
    compose up -d --wait --wait-timeout 180 --force-recreate --no-deps caddy
}

# Testa pelo próprio servidor, com o certificado validado para o domínio.
smoke() {
  local domain path
  domain="$(env_value APP_DOMAIN)"
  for path in /api/v1/health/ready /; do
    curl -fsS -o /dev/null --max-time 10 --retry 10 --retry-delay 6 \
      --retry-all-errors --resolve "$domain:443:127.0.0.1" \
      "https://$domain$path" || return 1
  done
}

# Encadeado com && porque "set -e" não vale dentro de um "if".
apply() {
  start &&
    log "sincronizando índices" &&
    compose exec -T api node dist/database/sync-indexes.cli.js &&
    log "teste final" &&
    smoke
}

restore_files() {
  git -C "$APP_DIR" checkout -q --detach "$1"
  [[ -z "$2" ]] || set_image_tag "$2"
}

main() {
  local version="${1:-${SSH_ORIGINAL_COMMAND:-}}"
  [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] ||
    die "versão inválida: use o formato 1.2.3"
  [[ -f "$ENV_FILE" ]] || die "$ENV_FILE não existe"

  exec 9>"$APP_DIR/.git/deploy.lock"
  flock -n 9 || die "já existe um deploy em andamento"

  git -C "$APP_DIR" fetch -q --tags origin
  git -C "$APP_DIR" rev-parse -q --verify "refs/tags/v$version^{commit}" >/dev/null ||
    die "a tag v$version não existe"
  git -C "$APP_DIR" merge-base --is-ancestor "refs/tags/v$version" origin/main ||
    die "a tag v$version não está na main"

  local previous_ref previous_tag had_previous=0
  previous_ref="$(git -C "$APP_DIR" rev-parse HEAD)"
  previous_tag="$(env_value IMAGE_TAG)"

  if running api; then had_previous=1; fi
  if running mongo; then
    backup || die "backup falhou; nada foi alterado"
  fi

  log "aplicando a versão $version"
  git -C "$APP_DIR" checkout -q --detach "refs/tags/v$version"
  set_image_tag "$version"

  if ! compose pull; then
    restore_files "$previous_ref" "$previous_tag"
    die "não foi possível baixar as imagens; os containers não foram trocados"
  fi

  if apply; then
    log "deploy ok: $version"
    return 0
  fi

  [[ "$had_previous" == 1 && -n "$previous_tag" ]] ||
    die "a versão $version falhou e está sem versão anterior no ar para voltar"

  log "a versão $version falhou; voltando para $previous_tag"
  restore_files "$previous_ref" "$previous_tag"
  if start && smoke; then
    die "a versão $version falhou; revertido para $previous_tag (dados e índices não são desfeitos)"
  fi
  die "a versão $version falhou e a volta para $previous_tag também; intervenção manual necessária"
}

# O checkout pode reescrever este arquivo: tudo é lido antes de executar.
main "$@"
exit
