#!/usr/bin/env bash
# Confere se uma versão pode ir para produção: a tag vX.Y.Z está na main, todos
# os checks do commit passaram e as imagens X.Y.Z foram publicadas.
#
# Uso (no CI, com o histórico completo): scripts/check-release.sh <X.Y.Z>
# Requer GITHUB_REPOSITORY, "gh" autenticado e "docker" logado no GHCR.
set -euo pipefail

REQUIRED=(
  'docs-build'
  'backend'
  'frontend'
  'e2e-browsers (Chrome, Firefox, Edge)'
  'docker-build (api)'
  'docker-build (app)'
  'actionlint'
  'shellcheck'
)

die() {
  printf 'erro: %s\n' "$*" >&2
  exit 1
}

version="${1:-}"
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] ||
  die "versão inválida: use o formato 1.2.3"
repository="${GITHUB_REPOSITORY:?GITHUB_REPOSITORY é obrigatório}"

sha="$(git rev-parse -q --verify "refs/tags/v$version^{commit}")" ||
  die "a tag v$version não existe"
git merge-base --is-ancestor "$sha" origin/main ||
  die "a tag v$version não está na main"

checks="$(gh api --paginate "repos/$repository/commits/$sha/check-runs?per_page=100" \
  --jq '.check_runs[] | [.name, .started_at, .conclusion // "pendente"] | @tsv')"

failed=0
for name in "${REQUIRED[@]}"; do
  # O mesmo commit pode ter várias execuções (push, tag, nova tentativa):
  # vale a mais recente.
  conclusion="$(awk -F'\t' -v name="$name" '$1 == name { print $2 "\t" $3 }' <<<"$checks" |
    sort | tail -1 | cut -f2)"
  if [[ "$conclusion" != success ]]; then
    printf 'check "%s": %s\n' "$name" "${conclusion:-ausente}" >&2
    failed=1
  fi
done
[[ "$failed" == 0 ]] || die "o commit da v$version não passou em todos os checks"

owner="${repository%%/*}"
for image in api app; do
  reference="ghcr.io/${owner,,}/rede-cafuringa-$image:$version"
  docker buildx imagetools inspect "$reference" >/dev/null ||
    die "imagem não publicada: $reference"
done

printf 'release %s liberada (%s)\n' "$version" "$sha"
