# Evidências dos Testes dos Requisitos Não Funcionais

**Data da execução:** 30/11/2026 · **Branch de origem:** `feat/testes-nao-funcionais`
**Evidência de implementação e testes:** [PR #113 — testes automatizados dos RNFs](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/113), integrado à branch `dev`. [Workflow Frontend CI — execução do PR #113](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/actions/runs/46534612607) (job `e2e-browsers` concluído com sucesso no Chrome, Firefox e Edge).

**Escopo desta evidência:** resultados de testes automatizados em modo de demonstração e configuração de serviços. Não substitui testes presenciais, implantação efetiva em produção ou ensaios com dispositivo físico quando exigidos.


**Ambiente local:**
- Linux 7.0, 8 núcleos e 6 GB de RAM;
- Google Chrome 158.0.8127.36 e Mozilla Firefox 159.0 (Playwright 1.65.1);
- o Microsoft Edge não está instalado nesta máquina e roda só no CI (job `e2e-browsers`).

**O que foi testado:** o build de produção do app, servido pelo `vite preview` (com compressão gzip, como o nginx de produção), em modo demonstração, mais os testes de configuração do backend.

## 1. Resumo Por Requisito

| RNF | Como é verificado | Resultado | Precisou corrigir o app? |
|---|---|---|---|
| RNF01 Eficiência de navegação | Protocolo com pessoas (`protocolo_usabilidade.md`) e teste automático de passos (`e2e/usabilidade.spec.ts`) | Automático: **6/6** (3 tarefas × 2 navegadores), cada uma em até 2 passos. Teste com pessoas: **pendente** | Não |
| RNF02 Tempo de execução de tarefas | Mesmo protocolo, tarefas T1 e T2 com pessoas em primeiro acesso | Automático coberto pelo RNF01. Teste com pessoas: **pendente** | Não |
| RNF04 Acessibilidade (WCAG 2.1 AA) | axe no navegador real em 17 páginas (`e2e/acessibilidade.spec.ts`) | **17/17** depois da correção | **Sim:** contraste |
| RNF05 Responsividade (360 a 1920 px) | 5 fluxos e 12 páginas em 4 larguras (`e2e/responsividade.spec.ts`) | **56/56** (28 no Chrome, 28 no Firefox) depois da correção | **Sim:** busca no Firefox |
| RNF06 Conectividade limitada | 10 medições por página, 1,5 Mbps, 300 ms de RTT, sem cache, CPU 4× mais lenta (`e2e/desempenho.spec.ts`) | **30/30** medições em até 5 s | Não |
| RNF10 HTTPS | Caddyfile e compose de produção (`backend/src/config/https-producao.spec.ts`) | **4/4** | Não |
| RNF12 Chrome, Firefox e Edge | 5 fluxos principais em cada navegador (`e2e/navegadores.spec.ts`) | **10/10** localmente (Chrome e Firefox). O job `e2e-browsers` com Chrome, Firefox e Edge foi aprovado no CI do PR #113 | Não |
| RNF13 Baixo custo | Licença de toda dependência de produção (`backend/src/config/licencas.spec.ts`) e tabela de serviços abaixo | **3/3** | Não |
| RNF14 PWA instalável | Manifesto, ícones, service worker, abertura sem conexão e instalabilidade do Chrome (`e2e/pwa.spec.ts`) | **7/7** (4 no Chrome, 3 no Firefox) | Não |
| RNF09 Privacidade do feedback | — | Não se aplica: as HU40 a HU43 estão fora do MVP | — |

**Total da suíte do Playwright:** 101 testes passaram e 21 foram pulados de propósito. O axe, o desempenho e a instalabilidade rodam só no Chromium, porque o resultado não depende do navegador ou o recurso é exclusivo do Chrome e do Edge.

## 2. Defeitos Encontrados Pelos Testes (Fase Red)

### 2.1 RNF04: Contraste Insuficiente em 15 de 17 Páginas

O axe no navegador real calcula o contraste com o CSS de verdade, coisa que o jsdom dos testes de unidade não fazia. As combinações reprovadas foram:

| Elemento | Cores | Contraste | Mínimo |
|---|---|---|---|
| Botão laranja principal (`.button-orange`), botão "Entrar" do cabeçalho, envio do cadastro de oferta, dia escolhido no calendário | branco sobre `#ff8d28` | 2,3:1 | 4,5:1 |
| Navegação inferior da produtora | `#ff851b` sobre branco | 2,4:1 a 3,0:1 | 4,5:1 |
| Texto secundário dos cards de produtora (fundo amarelo) | `#5f716b` sobre `#ffeea8` | 4,44:1 | 4,5:1 |

**Correção:**
- **Botões:** a laranja da marca continua, e o texto passa a ser o verde-escuro do site (`--ink`), com 5,84:1. A decisão foi do grupo, porque o branco vinha do protótipo e era exigido por um teste de unidade, que também foi atualizado.
- **Navegação:** passa a usar `--orange-text`, com 4,81:1.
- **Cards:** o texto secundário passa a `#56665f`, com 5,21:1.

### 2.2 RNF05: Rolagem Horizontal na Busca no Firefox em 360 px

Na tela de busca, a linha com o campo e o botão passava 30 px da borda no Firefox. No Chrome cabia. O motivo: a grade do formulário criava uma coluna `auto`, e o Firefox a dimensionava pela largura natural do campo de busca.

**Correção:** `grid-template-columns: minmax(0, 1fr)` em `.search-page .search-form`.

## 3. Medições do RNF06

**Condições:**
- Chromium com rede limitada a 1,5 Mbps (download e upload) e 300 ms de RTT;
- cache e service worker desligados;
- CPU 4× mais lenta;
- 10 carregamentos completos por página.

Cada medição vai da solicitação até o título da página visível, o evento `load` disparado e a thread principal livre.

| Página | Medições (ms) | Mediana | P90 | Em até 5 s |
|---|---|---:|---:|---:|
| Explorar (`/#/explorar`) | 3230, 2994, 2461, 2255, 2927, 3000, 2267, 2445, 2271, 3041 | 2694 | 3041 | 10/10 |
| Listagem de produtos (`/#/produtos`) | 3069, 2912, 2337, 2182, 2857, 2169, 2270, 2666, 2278, 2009 | 2307,5 | 2912 | 10/10 |
| Detalhe de produto (`/#/oferta/mel`) | 3584, 2652, 2341, 2230, 2698, 2695, 2507, 2300, 2035, 2565 | 2536 | 2698 | 10/10 |

Para conferir que a limitação estava ativa, verifiquei que o JavaScript principal (148 KB com gzip) levou 1,17 s para baixar, o que corresponde a 1,5 Mbps.

## 4. RNF13: Serviços Usados em Produção

| Serviço | Uso | Custo por usuário ou transação | Licença |
|---|---|---|---|
| Caddy | Proxy e HTTPS | Não | Apache-2.0 |
| Let's Encrypt | Certificado TLS | Não | Serviço gratuito |
| MongoDB Community | Banco de dados | Não | SSPL (código disponível, sem cobrança de uso) |
| Docker Engine | Contêineres | Não | Apache-2.0 |
| nginx | Servidor do app | Não | BSD-2-Clause |
| Pix estático | Pagamento do sinal | Não (sem intermediador) | Padrão do Banco Central |
| SMTP (Brevo ou o da hospedagem) | E-mails | Não, dentro do limite gratuito | Serviço |
| VPS (Locaweb ou Oracle Cloud Free Tier) | Hospedagem | Mensalidade fixa, não por usuário | Serviço |

**Dependências de produção:** todas têm licença livre (MIT, ISC, BSD, Apache-2.0, entre outras), conferidas pelo `licencas.spec.ts` nos lockfiles do backend e do app.

**Atenção:** a SSPL do MongoDB não é aprovada pela OSI. Ela não cobra pelo uso e só impõe obrigações a quem oferece o próprio MongoDB como serviço, o que não é o caso. Mesmo assim, vale o grupo registrar essa avaliação.

**Nota de cálculo:** as medianas acima foram recalculadas a partir das 10 amostras publicadas; P90 usa o método de posto mais próximo (9º valor em ordem crescente para 10 medições).

## 5. Como Reproduzir

```bash
cd app
npx playwright install chromium firefox   # uma vez
npm run test:e2e                          # todos os testes em navegador real
npx playwright test e2e/desempenho.spec.ts --project=chrome   # só o RNF06
```

```bash
cd backend
npx vitest run src/config/https-producao.spec.ts src/config/licencas.spec.ts
```

Verificações adicionais desta execução:
- **`./scripts/dev.sh check`:** passou. Backend com 1113 testes; app com 1571 testes e 92,13% de cobertura.
- **Imagem Docker de produção do app:** construída e aprovada no `scripts/smoke-app-image.sh`.

## 6. Limitações e Pendências

- **Edge:** não rodou localmente, porque a instalação no Linux pede `sudo`. O job `e2e-browsers` do [PR #113](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/113) executou com sucesso no CI com Chrome, Firefox e Edge. Não atribuir a esse job a contagem local de 10/10, que considera apenas Chrome e Firefox.
- **RNF06:** emulação no Chromium, não um celular real. O RNF pede um Android com 4 GB de RAM, então vale registrar também uma medição manual num celular, com o DevTools remoto e a rede limitada, seguindo as mesmas condições.
- **RNF01 e RNF02:** o teste com pessoas ainda precisa ser aplicado pelo grupo, conforme o [protocolo de usabilidade](protocolo_usabilidade.md). O teste automático só garante que cada tarefa é possível em poucos passos.
- **RNF07:** não integra esta suíte de teste de RNFs. O [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/80) registra recuperação de rascunho da HU44 após falha de envio, mas os casos exigidos de perda de conexão, recarregamento e fechamento/reabertura devem ser comprovados para os formulários aplicáveis. Não marcar atendimento integral com base neste documento.
- **RNF10:** o teste confere a configuração do Caddy. O redirecionamento HTTP → HTTPS de verdade foi visto num teste local do deploy (resposta 308) e deve ser conferido de novo no domínio publicado.
- **Dados:** os testes rodam com os dados de demonstração, não com a API real.
- **Cobertura WCAG:** os 17/17 resultados referem-se às verificações automatizadas do axe sobre as páginas incluídas; não constituem auditoria manual integral de todas as recomendações WCAG 2.1 AA.
