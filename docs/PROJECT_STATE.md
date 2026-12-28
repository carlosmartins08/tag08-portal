# Estado do projeto — TAG08

> **Autoridade atual (2026-11-09):** este arquivo reúne registros de épocas diferentes. Seções marcadas como históricas não são requisitos vigentes. Para esta release, o novo site TAG08 não usa ClickUp para receber ou operar submissões; Google Sheets é a base canônica estruturada. O CRM próprio é um projeto separado, com integração futura. O backend/CMS do blog ainda não foi escolhido; não usar WordPress como premissa. `blog-tag08` é o projeto editorial separado e o portal está preparado para consultar sua projeção pública versionada pela rota server-side `/api/editorial-content/v1`. O componente contextual renderiza no navegador após a consulta e permanece oculto até receber conteúdo real e relações editoriais explícitas; não usar fixtures como publicação. O legado `/insights` permanece preservado temporariamente até migração e validação do blog, sem redirecionamento antecipado. GA4 é responsável por mensuração e não substitui obrigações de LGPD. Onboarding está desativado e seu código/controles devem ser preservados. Consulte código, preflight e testes atuais para confirmar o comportamento implementado.

> **Atualizacao operacional (2026-11-24):** ha um unico renderizador local, iniciado por `npm run dev` em `localhost:3101`. Ele aplica os mesmos gates publicos: apenas evidencias aprovadas e idiomas publicados sao exibidos. Use `npm run content:status` e `npm run i18n:status` para acompanhar pendencias, sem uma variante visual alternativa. Decisoes pendentes continuam preservadas e ocultas ate aprovacao.

> **Cases — unificação e curadoria estática na Home (2026-11-24):** a Home é o único ponto de apresentação; as vitrines de mini-cases nas páginas de serviço foram retiradas. Quatorze sínteses factuais derivadas dos documentos de cases consultados no Drive estão autorizadas somente para a Home, com contexto/desafio, resposta da TAG08 e convite para conversar. O Drive não é integrado ao runtime e não foi alterado. A autorização da Home não libera páginas individuais: URLs de detalhe continuam sujeitas ao gate independente e fora do sitemap. Não foram incluídos cases sem documento-fonte consultado nem métricas não comprovadas.


- Home cases use a responsive, manually controlled editorial carousel with keyboard/touch navigation, a visible next-card cue, and non-repeated client names. Alugue por Temporada and Luciana Gadelha use their matching local logos under route-specific evidence approvals; the remaining cases use typographic identification. Case detail publication remains independently gated.

Atualizado em: `2026-12-28`

## Validação isolada das PRs #6 e #7

- A [verificação da #6](https://github.com/carlosmartins08/tag08-portal/actions/runs/52297536818) passou em `c3def08`. As auditorias npm de produção e desenvolvimento não apontaram vulnerabilidades. A integridade e as assinaturas do registro foram verificadas. O Prisma CLI 7.10.1 continua sem atestação individual de origem publicada pelo fornecedor.
- A #7 parte dessa versão da #6. O teste que precisa de PostgreSQL usa dados sintéticos em um banco descartável separado do site. A configuração pública continua com onboarding desativado e resposta HTTP 404.
- Ao atualizar o Next, conferir o formato dos scripts locais no HTML gerado pelo modo standalone, executar os testes de abertura da Home e conferir os atalhos em telas pequenas. O diagnóstico mantém as seleções ao rolar e respeita a largura da grade móvel. A revisão dos arquivos da Home preservou todos os textos em PT, EN e ES. A preparação preserva os links nativos e inicia os scripts mesmo se a imagem falhar.
- A situação dos testes deve ser conferida no último commit de cada PR. A integração na `main` dispara publicação automática e está fora desta etapa.

## Continuidade — Segurança 01.2 — 2026-11-25

- O trabalho de dependências permanece no worktree existente, agora na branch `p0-security-dependencies-01`, derivada da `main` observada em `0143a37`; a renomeação preservou HEAD e o diff. `npm run continuity:status` passou após a renomeação. Nenhum push, merge ou deploy foi realizado.
- Dependências atualizadas anteriormente nesta missão: Next 16.4.6, Prisma 7.10.1, Zod 4.6.7 e LHCI 0.16.1, com ajustes pontuais no lockfile. `npm audit --omit=dev` e `npm audit` passaram sem vulnerabilidades reportadas. A verificação local de assinaturas não concluiu: a conexão ao repositório TUF do Sigstore foi recusada pelo proxy local (`127.0.0.1:9`); isso não demonstra assinatura inválida. A CI agora tem uma job independente para repetir as auditorias e verificar assinaturas/atestações antes de qualquer script de instalação nessa job.
- `npm run verify:readiness` passou após a correção do verificador de rotas. O verificador agora confirma a cadeia precisa de `/en|es/cliente/onboarding` (308 apenas para a rota PT local e 404 terminal quando Onboarding está desativado), preservando a implementação e seus controles.
- A CI histórica de 2026-11-10 no SHA `8758c153` registrou seis falhas E2E. No checkout atual, os seis cenários correspondentes passaram em execução local direcionada (6/6). A CI de `0143a37` não executou E2E porque parou antes, em `verify:readiness`; não há nova execução remota após as correções locais.
- A auditoria `npm audit signatures` ainda depende de uma execução com acesso ao registry/TUF. O issue público Prisma ORM #30850 relata falta de proveniência npm para Prisma CLI 7.10.1; ausência de proveniência deve ser classificada separadamente de assinatura inválida e aguarda confirmação na CI. A decisão de publicação permanece pendente desse resultado.
- `next-env.d.ts` contém somente a referência gerada pelo Next para `./.next/types/root-params.d.ts`; foi preservado fora dos commits preparados, sem restauração manual.

## Continuidade — Segurança 01.6 — 2026-11-26

- Corrigido `localizeViewCountLabel`: aceita rótulos de visualização em PT, EN e ES, inclusive o singular produzido por `formatViewCount`, separadores de milhares e espaços de agrupamento; preserva rótulos fora do contrato numérico. Testes sintéticos de ida e volta passam. Nenhuma chamada a APIs produtivas foi feita.
- Revisadas as oito aprovações EN/ES de Home, Desenvolvimento Web, Gestão de Redes Sociais e Produção Audiovisual. Nenhum texto traduzido foi alterado: Home e Desenvolvimento Web tiveram somente apresentação/fallback PT; a correção compartilhada de contagens mantém rótulos localizados; os arquivos de conteúdo de Redes Sociais e Produção Audiovisual não mudaram. Fingerprints recalculados: Home `72b4738c3e23bdf489a360a2835ff96b677ab203632d77e6d609214d379de705`; Desenvolvimento Web `5c245c082bc93006cbc7c90d534d896a68ed7d62d2286d4befcfafe349e774c4`; Gestão de Redes Sociais `d7418e1f28352014ab42352af76a0d7429fb005aae4f286d182598c768d5a610`; Produção Audiovisual `070c02f9d764cceb6d0a626dd429592258558cc50668f02e7c08e88222c02104`. Os oito estados EN/ES permanecem aprovados e a indexação continua PT-only.
- Validação local: localização 5/5, catálogo Home 8/8, YouTube/contagens 6/6, E2E Home 4/4, `npm run verify:readiness` e `npm run build` passaram. Isso não substitui a CI remota: PR #6 ainda aguarda push autorizado. A branch permanece baseada na main `0a27c51`; `next-env.d.ts` continua fora dos commits.

## Continuidade — Segurança 01.4 — 2026-11-26

- Os seis cenários E2E reprovados na CI do candidato `cfeae472` foram reconciliados com os contratos atuais, sem alteração funcional: quatro expectativas do Contato agora correspondem às confirmações renderizadas; a Home verifica o título editorial vigente, os 14 IDs de cases autorizados, os dois logos aprovados e mantém as páginas individuais em 404; os idiomas EN/ES liberados são verificados como HTTP 200, com canonical próprio e `noindex`, fora do sitemap; a rota EN do Onboarding não publicado continua redirecionando para PT e termina em 404.
- Validação local no checkout da branch `p0-security-dependencies-01`: os seis cenários E2E direcionados passaram (6/6). A CI remota ainda não foi executada sobre essas alterações; o PR #6 permanece no SHA anterior até autorização de push.
- Metadados do registry npm para `prisma@7.10.1`: versão e `dist.integrity` coincidem com `package-lock.json`; o registry publica duas assinaturas com o mesmo key ID. O registro da versão não contém `dist.attestations` nem `dist.provenance`. A CI anterior reportou assinaturas verificadas para 554 pacotes e atestações para 135, sem identificar individualmente os pacotes atestados; portanto, a ausência de proveniência específica do Prisma permanece confirmada, sem evidência de assinatura inválida.
- `next-env.d.ts` permanece como alteração local preexistente, fora desta reconciliação e fora do commit.

## Decisão operacional vigente — Google Sheets sem ClickUp no site — 2026-10-28

- O Google Sheets é a base canônica dos registros operacionais estruturados do novo site. Contato e Talentos persistem diretamente nas abas correspondentes, sem token, lista, tarefa ou confirmação ClickUp.
- ClickUp não é destino operacional de nenhuma submissão do site nesta release. O CRM próprio será desenvolvido como projeto separado; qualquer integração futura exigirá decisão e contrato próprios.
- O backend/CMS editorial ainda é uma decisão pendente. O projeto do blog é separado; o portal não deve assumir um fornecedor, renderizar conteúdo de fixture ou redirecionar `/insights` antes da migração/publicação real. GA4 permanece na camada de mensuração e não substitui controles ou obrigações de privacidade/LGPD.
- Onboarding permanece desativado e preservado; não o habilite nem remova seus consumidores legados por inferência. A identidade visual aprovada permanece a referência; não realizar redesign.
- Os registros abaixo que descrevem roteamento do site, Task IDs, retries ou integração de submissões com ClickUp são histórico de decisões superadas, não instruções ou critérios de aceite ativos.

## Integração editorial com o blog — 2026-11-09

- O consumidor do portal usa o contrato `tag08.editorial.v1` e a API interna `/api/editorial-content/v1`; a aplicação não conhece nem exige o CMS de origem. A API faz validação server-side, mas os cards contextuais são renderizados após a consulta no navegador.
- A origem configurável permanece limitada à API HTTPS pública de `blog.tag08.com.br`; falhas, contrato inválido, resposta vazia ou falta de curadoria não geram conteúdo substituto.
- Relações entre artigos e páginas de serviço são curadoria explícita por ID estável em `EDITORIAL_RELATIONSHIPS_V1`; a lista segue vazia até a decisão editorial. Não inferir relações por palavras-chave.
- O acervo e a rota local `/insights` permanecem preservados por enquanto. Migrar artigos e mapear slugs antes de aposentar a rota ou configurar redirecionamentos.
- Estado consultado nesta data: o endpoint do projeto blog ainda não tem fonte editorial conectada, então a sincronização real permanece pendente da escolha e integração do backend e da curadoria de relações.

## Encerramento de bloqueios Sheets/Build — 2026-10-28

- A escrita operacional em Sheets consulta a coluna de Delivery ID antes do append. Um HTTP 2xx sem `updates.updatedRange` no formato de linha aprovado continua como resultado incerto (`outcomeUnknown`); o runner de staging pode fazer uma única repetição com a mesma chave, que volta a consultar o Delivery ID antes de tentar novo append. Isso evita replay cego; não oferece garantia distribuída contra concorrência.
- Não foi localizado relatório/log acessível com a resposta real do append anterior nem com seu run ID/Delivery ID. Nenhum replay ou novo append externo foi feito nesta missão. Antes de repetir aquela submissão, o operador precisa fornecer o run ID/Delivery ID original para uma consulta somente de leitura na aba de staging.
- Testes diretos com mocks: adaptador Sheets 10/10 e preflight/runner de staging 8/8. `npm run build` atual passou, incluindo `prisma generate` 7.8.0, TypeScript, Next build e standalone. O erro histórico em `127.0.0.1:9` ocorreu ao buscar checksum/binário do Prisma através do proxy local e não foi reproduzido no build atual; não é falha de conexão com banco. O launcher multi-arquivo `node --test` segue limitado por `spawn EPERM` no ambiente do agente.

## Validacao da missao atual

- A diretriz visual vigente segue WCAG 2.2 AA por combinação renderizada, preservando a identidade escura/lime; pares medidos abaixo do mínimo foram corrigidos localmente em Serviços e Talentos. Há testes Axe focados nesses componentes e teste de foco 3:1 no seletor de área em 390, 768 e 1440 px. A verificação global Axe mantém contraste desativado por limitação conhecida com alguns tokens CSS; gradientes/fundos indetermináveis não são declarados aprovados e requerem revisão manual. `DESIGN.md` registra o critério; não há gate de build para contraste global.
- Rodapé: assinatura da marca, frase institucional, selos, identificação da empresa, direitos autorais, rótulos legais e nomes acessíveis de links sociais/WhatsApp acompanham o idioma ativo usando as traduções existentes ou cópias curtas locais. A grafia “Agência Estratégica” foi corrigida; o descritor agora realmente aparece em caixa alta por meio de um override CSS restrito, após `.tag08-meta` global anular a utilidade `uppercase`. O destino `x.com` agora tem nome acessível e símbolo X, no lugar da ave antiga do Twitter. Política de Privacidade e Termos de Uso aparecem uma única vez no rodapé, na faixa legal final. A coluna Ecossistema usa o mesmo alinhamento, cor de texto e tratamento do título das demais colunas; setas externas foram preservadas e movidas após os rótulos. `ItsHoverActionIcon` já é usado em CTAs de envio e código; não é um conjunto de marcas sociais. A família visual de ícones sociais ainda precisa de consolidação própria. O serviço de Hospedagem e Manutenção permanece com o enquadramento “Continuidade Web” aprovado para distingui-lo como continuidade adjacente à família Tecnologia; o destino de ecossistema de hospedagem é um subdomínio separado. A captura fornecida cobre desktop; tablet/mobile continuam sem validação visual nesta execução. As diferenças de altura entre itens de navegação observadas decorrem dos rótulos que quebram em duas linhas; não foi comprovada divergência de `line-height` entre listas. Textos legais extensos do modal seguem em português, sem tradução improvisada.
- Os assets aprovados da Darker Grotesque e sua licença OFL estão versionados; a integração tipográfica permanece pausada. A foundation cromática aprovada (`#DDF81D` institucional e `#3F5A00` funcional) foi reconciliada; o acento padrão dos avatares externos também usa o lime aprovado.
- A jornada de Contato foi estruturada para qualificar projetos, clientes atuais e parcerias; esta unidade não altera distribuição automática de leads. As demais alterações locais permanecem fora dela e ainda não foram consolidadas.
- Corrigido o foco de teclado do primeiro servico no painel agrupado do Header, usando a ordem renderizada.
- Corrigida a superficie de eventos do palco editorial da Home sem tornar a camada decorativa clicavel.
- Aplicado `ResilientImage` ao hero da Assessoria para tratar indisponibilidade temporaria do CDN.
- A suite critica foi reexecutada com o build atualizado: 89 testes aprovados em 2,9 minutos, incluindo as tres correcoes direcionadas.
- O gate de contratos foi atualizado para o novo fingerprint de `ClienteOnboarding.tsx`, mantendo `en` e `es` aprovados.
- A suíte `npm test` passou integralmente, incluindo contratos de rotas, localização, rastreamento, simuladores e APIs.
- O CTA hero de audiovisual foi incluído no `TrackedOutboundLink`, eliminando a última chamada direta de WhatsApp detectada pelo contrato.
- Remapeadas as superfícies neutras do design system para separar melhor canvas, cards, áreas sutis e bordas sem alterar o acento lime.
- Auditorias de cores, contrato visual e UX matrix passaram; a suíte crítica de navegador fechou em 89/89 após a alteração global de tokens.
- Padronizado o rótulo M-07 da Home para caixa alta, mantendo a convenção dos demais cards do bento.
- A primeira frente da página de Serviços recebeu uma superfície clara de destaque, com textos, tags, bordas e CTA remapeados para contraste sobre o canvas dark.
- A suíte crítica foi reexecutada após a alteração: 89/89 testes aprovados.
- Corrigido o contraste do CTA da superfície clara, incluindo texto e ícone sobre o botão escuro.
- No piloto da Home, 10 glows decorativos deixaram de usar o verde e passaram a usar neutros translúcidos; CTAs, foco e estados ativos foram preservados.

## Missão em andamento

- Talentos: o formulário aceita múltiplas áreas e respostas adaptativas em contrato v2; v1 e o identificador legado foram preservados. O operador aprovou os testes de contrato (9/9) e persistência/idempotência (6/6), total 15/15. TypeScript passou. Build isolado e E2E v2 permanecem pendentes: o Prisma não obteve o `schema-engine` por falha de conexão ao proxy local configurado; o runtime de testes do agente também tem o bloqueio conhecido `spawn EPERM`. Integrações externas continuam desativadas.

- Home: removida a vitrine redundante de portfólio em validação, refinado o mapa de soluções e mantida a navegação dos cases. O conteúdo EN/ES existe apenas como rascunho gated; a prontidão permanece pendente de revisão linguística. Build e 94 testes E2E críticos passaram.
- Onboarding: jornada autenticada por magic link para clientes de projetos/contratos confirmados; a interface pública não oferece modo de envio `tag08_team`, e a submissão permanece vinculada à sessão e à jornada autorizada. Contato e Banco de Talentos são canais públicos separados. EN/ES permanecem indisponíveis até revisão linguística. A validação posterior P1.2F.1 passou em 7/7 E2Es, com PostgreSQL sintético isolado.
- Refinada a experiência do Header sem alterar rotas ou contratos: navegação de serviços agrupada por decisão, CTA de contato visível no mobile, atalho de acessibilidade, foco/semântica revisados e redução de movimento respeitada. QA responsivo concluído em cópia isolada do HEAD (build oficial PASS) nos viewports 390, 768 e 1440 px: variantes, menu/CTA, teclado e foco, Escape, navegação e ausência de overflow aprovados. A identidade da antiga instância `localhost:3101` não foi comprovada; ela não foi usada como evidência.

## Estado de integração (snapshot histórico; não usar como estado corrente)

- Linha de trabalho esperada: `main`. Uma missão ativa deve usar uma branch curta no padrão `p<numero>-<tema>`, criada a partir desta base.
- Destino de integração: `main`, no baseline aprovado `c1aab5f` (`2026-10-28`).
- Commit-base de integração: `c1aab5f`.
- Relação: o histórico de P0 e P1 está contido em `main`; as branches locais foram removidas após comprovar que eram ancestrais, e suas referências remotas permanecem históricas. O único commit divergente de P2 permanece isolado na branch de recuperação indicada abaixo.
- Regra ativa: não desenvolver diretamente em `main`. Cada missão começa em uma branch curta, passa pelos gates e volta por PR; o checkpoint aceita apenas `main` ou o padrão de missão registrado.

## Checkpoint executável

- Última missão concluída: a PR #6 passou na verificação remota em `c3def08`. A PR #7 reúne as verificações adicionais de desempenho, navegação e formulário em ambiente isolado.
- Próxima missão autorizada: validar a versão mais recente da #7 e encaminhar as duas PRs para revisão. Preservar a `main`, o site público e a hospedagem até autorização para integrar.
- Antes de desenvolver: `npm run continuity:status`. O lan?ador `npm run dev` confirma a identidade do checkout, falha se a porta solicitada estiver ocupada e inicia somente o renderizador com os gates p?blicos.
- Antes de commitar: o hook local exige `docs/PROJECT_STATE.md` e `docs/CHANGELOG.md` no mesmo commit de qualquer alteração de comportamento. Para ativá-lo em uma instalação existente: `npm run setup:hooks`.
- CI: o workflow busca o histórico completo para validar o commit-base, pois um checkout raso não permite provar a ancestralidade da branch.
- Localização: as assinaturas de fonte são calculadas com quebras de linha normalizadas para evitar falso positivo entre Windows e Linux.
- Tipos de dados: `npm run lint` gera o cliente Prisma antes do TypeScript. Assim, uma instalação limpa no CI valida os mesmos imports que o ambiente local, sem depender de arquivos gerados anteriormente.
- Rotas HTTP: `npm run verify:routes` sobe o build de produção em uma porta isolada quando `BASE_URL` não é informado; em staging, a mesma variável aponta para o ambiente real. A checagem não depende mais de um servidor local esquecido em `:3000`.
- Testes visuais: contratos de localização verificam URL canônica, idioma e título principal; não usam contagem de elementos de layout, que muda legitimamente quando a página evolui.
- Navegador local: `npm run test:browser` usa a porta `3211` e inicia o build atual, sem reutilizar um `next dev` em `:3000`. Para validar staging, usar explicitamente `E2E_BASE_URL`.
- Runtime local: `npm run dev` usa `localhost:3101` e `.next-dev`; `npm run test:browser` pode iniciar um runtime de teste isolado em `:3211`. Cada processo informa sua identidade; nenhum processo ocupado ? reutilizado ou encerrado automaticamente.
- Tailwind: `src/index.css` limita a descoberta de classes ao diret?rio `src`. Caches gerados (`.next`, `.next-dev`) nunca podem entrar na varredura, pois isso realimenta CSS compilado e corrompe classes arbitr?rias.
- Higiene do repositório: `.lighthouseci/` contém relatórios gerados de auditoria e permanece fora do Git; os resultados devem ser tratados como artefatos de CI, não como fonte do produto.
- Assets públicos: `src/proxy.ts` deixa URLs com extensão de arquivo passarem sem reescrita de idioma. Isso preserva imagens da equipe e demais arquivos em `public/`.

## Alterações locais a preservar e separar

- Discoverability: `/llms.txt` é servido por uma rota estática do Next. O checkpoint focado inclui a remoção do arquivo de raiz, a exclusão no `proxy` e a verificação de rota.
- Ativos de clientes: os SVGs em `public/clients/` estão versionados. As 12 marcas autorizadas para `/sobre` são controladas por `src/content/publicEvidence.ts`; qualquer novo logo exige a mesma aprovação por item e rota.
- Evid?ncias p?blicas: `src/content/publicEvidence.ts` libera somente registros `approved` nas rotas autorizadas. Estados `pending` e `investigate` permanecem registrados e vis?veis em `npm run content:status`, mas n?o s?o renderizados em qualquer ambiente.
- Refer?ncia visual local: `http://localhost:3101` usa o mesmo renderizador p?blico seguro; n?o existe modo alternativo com tarjas ou conte?do n?o aprovado.

## Onde o conteúdo realmente vive

| Camada | Responsabilidade | Fonte principal |
| --- | --- | --- |
| Tela por rota | Estrutura e maior parte do texto visível | `src/features/site/pages/` |
| Resolução de rota | Escolhe qual tela renderizar | `src/features/site/RouteContent.tsx` |
| URL, metadata, sitemap e idioma | Canonical, SEO e publicação por idioma | `src/config/routeRegistry.ts` |
| Dados editoriais estruturados | Cases, posts, serviços e dados compartilhados | `src/data.ts` e `src/content/` |
| Interface global | Navegação, rodapé, WhatsApp, breadcrumbs e diálogos | `src/components/` e `src/features/site/SiteShell.tsx` |
| Conteúdo multilíngue | Catálogos, paridade e tradução | `src/i18n/` |
| Conteúdo oficial externo | YouTube e avaliações Google, com origem identificada | `src/lib/officialContent.ts` e `server/officialContent.ts` |

## Conflitos que exigem decisão de negócio

- `/sobre`: o checkpoint de 02/09 descrevia competências sem pessoas; o commit de 11/09 reintroduziu sete perfis, cargos e fotos. Os perfis ficam preservados para revisão, mas voltaram a ficar fora da renderização pública para manter a versão editorial aprovada nesta sessão.
- `/`: há cases, citações e imagens que precisam ser confrontados com a regra de prova registrada em 02/09. Não presumir que estarem no código equivale a autorização de publicação.
- Serviços históricos indexáveis: Assessoria, Process Intelligence, Process Activation e Hospedagem continuam no registry. A existência técnica da rota não confirma prioridade comercial atual.

## Fontes de decisão e continuidade (mapas de consolidação são evidência histórica)

- Baseline e estado atual observado: `docs/architecture-consolidation/01_CURRENT_STATE_MAP.md` e `11_P0_BASELINE.md`.
- Reconciliação histórica entre arquiteturas: `docs/architecture-consolidation/02_CANONICAL_VS_PARALLEL.md` e `10_CONSOLIDATION_WAVES.md`; consultar como evidência datada, não como descrição automática da arquitetura atual.
- Próximas fases de saneamento: `docs/architecture-consolidation/10_CONSOLIDATION_WAVES.md`.
- Rotas e indexação: `docs/architecture-consolidation/03_ROUTE_AND_PAGE_INVENTORY.md` e `src/config/routeRegistry.ts`.
- Evidências públicas: `docs/architecture-consolidation/13_PUBLIC_EVIDENCE_APPROVAL_MATRIX.md`, `14_PUBLIC_EVIDENCE_DECISIONS.md` e `15_P0_4_INVESTIGATE_IMPLEMENTATION.md`.
- Integrações e riscos: `docs/architecture-consolidation/07_INTEGRATION_MAP.md` e `09_RISK_REGISTER.md`.
- Arquitetura, conteúdo e contratos: `docs/architecture-consolidation/01_CURRENT_STATE_MAP.md`, `05_CONTENT_SOURCE_MAP.md`, `07_INTEGRATION_MAP.md` e os contratos em `server/`.

## Regra para a próxima sessão

1. Conferir `git status --short`, branch e último commit.
2. Ler este arquivo e `docs/architecture-consolidation/10_CONSOLIDATION_WAVES.md`; consultar `docs/architecture-consolidation/14_PUBLIC_EVIDENCE_DECISIONS.md` quando a tarefa envolver publicação de evidências.
3. Escolher uma única missão do roadmap.
4. Não reabrir conteúdo pendente sem evidência ou decisão registrada.
5. Antes de aprovar conte?do, rodar `npm run content:status`; para tradu??es, rodar `npm run i18n:status`; a interface ? sempre validada por `npm run dev`.

## Registro histórico superado — Operational submission architecture (2026-10-27)

- Contact and Talent API routes now persist directly to Google Sheets when SUBMISSIONS_ENABLED=true and GOOGLE_SHEETS_ENABLED=true; they do not fall back to PostgreSQL. Both flags are false in .env.example, and ClickUp remains disabled by the existing flags. No external write was performed in this mission.
- The A:D envelope remains intact. Contact keeps its existing E:P projection and uses Q:W for the Sheets row reference, ClickUp status/task reference, attempts, safe error code, Sheets status, and update time. Talent adds a v1 projection in E:Q (including the complete v2 interestAreas[]) and uses R:X for the same delivery state. The adapters reject missing or mismatched E+ headers before appending; operators must prepare/approve those headers before any activation.
- Record and Sheets Delivery IDs are stable SHA-256-derived values from submission type plus the idempotency key. Exact replay reuses the row; changed payload returns HTTP 409. ClickUp is routed only for commercial Contact (new_project) and Talent; other Contact intents remain in Sheets without Pre-sales routing. ClickUp Talent projection omits professional links, consent and UTM and labels the record for human evaluation.
- Sheets is authoritative for Contact/Talent canonical submissions; ClickUp state is an independent delivery state. The implementation does not claim a distributed transaction or exactly-once delivery. Same-process requests are serialized; concurrent writers across multiple app instances can still race. A retry requires replay with the same idempotency key; failed/pending rows need reconciliation.
- Onboarding remains on the existing PostgreSQL control-plane and submission transaction because link redemption, session ownership, revocation, draft/resume, and authorized completion rely on database constraints/transactions. Sheets cannot safely replace those controls. A direction decision is still needed for how to retain that security boundary while removing PostgreSQL from submission persistence; no Onboarding code was changed.
- PostgreSQL models, migrations and the SQL integration worker remain for Onboarding and legacy consumers; removal is deferred until each consumer has a verified replacement. No P4 files, external services, or next-env.d.ts were changed.

## Registro histórico superado — integracao operacional Sheets/ClickUp (2026-10-27)

- Contato e Talentos gravam submissoes operacionais no Google Sheets, preservando A:D e usando em D o envelope v2 com SHA-256 do payload canonico. As projecoes estruturadas E+ mantem os campos implementados. Replay le JSON legado e o digest v2 anterior sem regravar o historico.
- Record ID e Delivery ID permanecem estaveis pela chave de idempotencia. IDs duplicados na planilha bloqueiam para reconciliacao; append sem referencia de linha confirmada nao e tratado como concluido. Atualizacao de estado exige confirmacao da linha e intervalo exatos.
- ClickUp recebe somente novos projetos de Contato e Talentos. Resultado incerto apos possivel criacao fica UNKNOWN; replay procura a tarefa pelo nome deterministico e nao cria outra se nao puder confirmar sua existencia. Replays tem limite de oito tentativas e nao rodam automaticamente em background.
- Talentos exige chave de idempotencia; chave ausente e rejeitada antes da persistencia. Todas as areas continuam estruturadas em E+.
- Transmissoes permanecem desativadas. Testes usam adaptadores simulados; nenhuma escrita externa ocorreu.
- Limites: Sheets e ClickUp nao oferecem transacao conjunta; o lock cobre somente o processo atual e escritores distribuidos ainda podem concorrer. O hash em D e pseudonimo correlacionavel, nao anonimato. Consumidores externos do D legado, allowlist/finalidade/acesso/retencao e cabecalhos reais de staging precisam de confirmacao antes da ativacao.
- Validacao: testes operacionais diretos passaram 29/29; npx tsc --noEmit passou. O runner agregado node --test falhou por spawn EPERM, mas os mesmos tres arquivos .mjs passaram executados diretamente. O teste TypeScript do handler e o build atualizado permanecem pendentes por bloqueio de subprocesso. Nao homologado em staging.

## Onboarding security and persistence boundary - 2026-10-27

- The existing Onboarding completion transaction remains unchanged: it verifies the hashed session and active journey, handles idempotency, stores the submission, queues the two deliveries, closes the journey, clears the draft, and records the audit event.
- New SQL outbox deliveries now receive server-built, destination-specific projections. Sheets retains existing operational fields while excluding consent/auth metadata and untrusted browser-provided sheetPayload/clickupPayload. ClickUp also omits the tax identifier. The adapters apply the same projections when replaying older full-payload outbox entries. No external write occurred.
- Full removal of PostgreSQL is not safe with the approved guarantees and current constraints. Magic Link one-use, session expiry/revocation, draft ownership, cross-journey isolation, concurrent completion and idempotent closure rely on transactional state. Sheets has no conditional uniqueness or compare-and-set transaction to preserve these guarantees. No PostgreSQL code was removed and Onboarding remains dependent on it.
- Required decision to resume the full cutover: authorize a secure transactional mechanism for identity/session/revocation state that conforms to the no-database target, or revise the no-PostgreSQL constraint for the control plane. Do not weaken one-time use, revocation, isolation or completion guarantees to force a Sheets-only implementation.
- Validation: destination projection and existing operational adapter/store suites passed 32/32 with synthetic inputs; TypeScript passed. The updated isolated Next.js build stopped at process creation with spawn EPERM. No database, migration or external service was used; staging is not homologated.

## Release preparation - 2026-10-27

- Added the reversible `ONBOARDING_ENABLED` release gate. Production defaults closed; the page returns not-found and Onboarding APIs/administrative link operations return unavailable before database access unless explicitly enabled. Development retains the prior behavior when unset. This does not replace the PostgreSQL control plane or mark Onboarding complete.
- Deployment preflight now requires the flag explicitly and rejects enabling Onboarding for production. The staging template keeps it disabled. Contact and Talent routes are outside this gate; integrations remain independently disabled by their existing flags.
- Validation: availability policy and guarded-route checks passed by direct Node execution; TypeScript passed. `tsx` test execution was blocked by `spawn EPERM`. Isolated build and HTTP route checks remain unverified; no database, integration, or deployment operation was performed.

## Evidência de implementação — Contato e Talentos somente Sheets — 2026-10-28

- Para esta release, as rotas `/api/contact` e `/api/talent-applications` validam e persistem diretamente nas abas `Leads` e `Talentos`. O Google Sheets é o único destino operacional desses fluxos; ClickUp não é consultado nem recebe tarefas, e os fluxos não usam PostgreSQL/outbox SQL.
- A identidade continua determinística por tipo de submissão e `Idempotency-Key`; o adapter procura o Delivery ID antes de append, verifica o payload, retorna a referência de linha e sinaliza conflito de chave/payload. Isso não promete exclusão de corrida entre múltiplos processos gravando simultaneamente no Sheets.
- Colunas ClickUp legadas permanecem no contrato para compatibilidade; novas linhas recebem `NOT_ROUTED`, sem Task ID, tentativas ou erros artificiais. O worker rejeita entregas SQL históricas de Contato/Talentos antes de chamar a API ClickUp.
- O preflight e o runner de staging não exigem credencial/lista ClickUp para Contato/Talentos. A configuração pública permanece desligada por padrão. Onboarding e seus consumidores independentes permanecem desativados/preservados.
- Validação externa desta missão: PASS em cópia isolada. `/api/contact` e `/api/talent-applications` retornaram 202; replay preservou Record ID e linha; linhas sintéticas foram limpas e confirmadas ausentes. ClickUp e banco não foram usados.
