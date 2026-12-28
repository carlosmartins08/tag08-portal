# CHANGELOG - TAG08

## 2026-12-28

- PR #6. Dependências transitivas corrigidas sem mudança de versão principal do Prisma. O diagnóstico da Home aparece uma só vez desde o HTML inicial e mantém a navegação por teclado.
- PR #7. Os testes usam Node 24 e ações fixadas por commit. A auditoria de desempenho mede quatro páginas em dois perfis e verifica separadamente a resposta 404 do onboarding. O canal de segurança aponta para o formulário privado do GitHub.
- A abertura da Home prioriza a imagem principal no celular e preserva a altura real das seções para navegação por atalhos. A rolagem sob um cursor parado mantém a etapa do diagnóstico e os cartões cabem na grade móvel. A animação contínua da imagem fica desativada em telas pequenas com toque.
- Revisar e editar o onboarding não enviam o formulário. O fluxo de confirmação, repetição segura e revogação passa a ser verificado em PostgreSQL 16 descartável. A funcionalidade continua desativada no site.

## 2026-11-26

- Segurança 01.6 (correção funcional): `localizeViewCountLabel` agora reconhece rótulos PT singular/plural e contagens formatadas em PT/EN/ES, preservando textos sem formato numérico. Cobertura sintética adicionada para valores e conversão entre formatador e localizador.
- Segurança 01.6 (revisão local EN/ES): revisadas as oito aprovações das rotas Home, Desenvolvimento Web, Gestão de Redes Sociais e Produção Audiovisual. Os textos traduzidos não mudaram; ajustes de apresentação, fallback em português e formatação de contagens foram considerados. Atualizados somente os quatro fingerprints autorizados. `verify:readiness` passou localmente; a CI do PR #6 aguarda push autorizado.
- Segurança 01.4: reconciliadas seis expectativas E2E com os contratos vigentes de Contato, evidências da Home e publicação/indexação multilíngue. As verificações funcionais e de privacidade foram preservadas; os seis cenários direcionados passaram localmente no checkout candidato. Nenhuma implementação funcional foi alterada. A CI remota aguarda push autorizado.
- Confirmados no registry npm os metadados de `prisma@7.10.1`: duas assinaturas publicadas e integridade compatível com o lockfile; sem atestação/proveniência no registro da versão. Essa lacuna é distinta de assinatura inválida.

## 2026-11-25

- Preparação da correção de segurança na branch `p0-security-dependencies-01`: a auditoria completa e a de produção passaram sem vulnerabilidades reportadas; `npm run verify:readiness` passou depois que o verificador foi alinhado à cadeia 308 → 404 da rota localizada de Onboarding desativado. A job `supply-chain` foi acrescentada ao workflow existente para auditar produção, auditar todas as dependências e verificar assinaturas/proveniência em etapa separada, com `npm ci --ignore-scripts` antes dessas verificações. A checagem local de assinaturas permanece inconclusiva por recusa de conexão ao TUF do Sigstore no proxy; nenhuma assinatura inválida foi observada.
- Classificação das seis falhas E2E históricas (CI do SHA `8758c153`): nome acessível do botão legal desatualizado; expectativa de botão desatualizada para CTA que é link; dados de perfis aprovados ausentes no checkout histórico; e três falhas idênticas de landmark duplicado em Privacidade nos viewports desktop/tablet/mobile. Os seis cenários passaram no checkout atual (6/6). A CI da `main` em `0143a37` parou em readiness e pulou os E2E; a confirmação remota das correções depende de nova CI autorizada.
## 2026-11-25

- Missão 05-B: alinhados os papéis semânticos dos contextos claros ao canvas institucional `#F2F2F2` e ao conteúdo primário `#0D0D0D`, sem substituir valores globais. O contexto escuro passou a reutilizar o token `border-subtle` para bordas estruturais; o card selecionado do diagnóstico agora consome o fundo e o foco do contexto em vez de duplicar cores locais. Adicionado teste de regressão para esses contratos. A prévia canônica foi identificada pela cadeia `tools/dev-preview.mjs` e uma captura desktop da Home foi inspecionada. Contraste efetivamente renderizado, estados interativos e viewports 390/768/1440 não foram verificados: o controle do navegador Windows encerrou a sessão ao perder a confiança no URL ativo.
- Integrada a Darker Grotesque variável local (300–900) via `next/font/local` ao papel opt-in `--font-editorial`; Manrope permanece em `--font-sans`, `--font-display`, corpo e navegação. Aplicada a dois títulos editoriais-piloto (Home/diagnóstico e Desenvolvimento Web), calibrados e verificados em 390, 768 e 1440 px. A navegação protegida permaneceu pixel-idêntica nas capturas; build e auditorias tipográfica/visual passaram.
- Reconciliado o `DESIGN.md` com a direção institucional aprovada, distinguindo regras normativas de tokens e tipografia atualmente implementados. Formalizadas a proteção integral da navegação e suas dependências, as referências positivas da Home, princípios de coleta/experiência, acabamento e referências metodológicas NN/g; nenhuma interface ou token foi alterado.

## 2026-11-24

- Reworked the Home case collection as a manually controlled, responsive editorial carousel with keyboard and touch navigation, a visible next-card cue, reduced-motion behavior, and non-repeated client names. Only the locally stored Alugue por Temporada and Luciana Gadelha logos are shown, each behind its own route approval; the other cases use typography, not invented or generic imagery. Added evidence and browser assertions for the two approved marks.

- A Home passou a exibir 14 sínteses estáticas de cases com origem nos materiais consultados do Drive. A autorização registrada vale somente para a seção da Home; páginas de detalhe continuam bloqueadas, o Drive não participa do runtime e nenhum resultado quantitativo foi inventado. A seção usa seu gate `home-case` independente do gate `case-study`.

## 2026-11-10

- Consolidada em `DESIGN.md` a diretriz de contraste WCAG 2.2 AA sem impor tema claro ou alterar a identidade escura/lime. Corrigidos pares renderizados abaixo do mínimo em Serviços e Talentos; adicionadas verificações Axe focadas para os dois componentes e teste de contraste do foco no seletor de área em 390, 768 e 1440 px. Gradientes e outros fundos indetermináveis continuam exigindo revisão manual.

## 2026-11-09

- Preparado o consumidor editorial entre portal e `blog.tag08.com.br` sem pressupor CMS: os blocos contextuais consultam a API interna `/api/editorial-content/v1`; a rota server-side valida o contrato `tag08.editorial.v1`, e o navegador só renderiza artigos publicados com URL canônica válida e curadoria explícita por ID. Sem origem, resposta válida ou relação curada, o bloco fica oculto e não recorre a `BLOG_POSTS`. O acervo e a rota legados `/insights` foram preservados até migração e validação do blog. O backend editorial segue sem escolha e a sincronização real permanece inativa enquanto a origem não estiver conectada.

## 2026-11-06

- O rodapé passou a renderizar os campos de marca, selos, identificação institucional, direitos autorais e rótulos legais a partir das traduções existentes; os nomes acessíveis de links sociais e WhatsApp acompanham o idioma ativo. Corrigida a grafia “Agência Estratégica” e o conflito CSS que impedia a caixa alta desse descritor. O link de X agora usa rótulo e símbolo compatíveis com seu destino. Política de Privacidade e Termos de Uso permanecem em um único local no rodapé. A coluna do ecossistema alinha os rótulos às demais colunas e mantém setas para indicar destinos externos. A família de marcas sociais ainda requer decisão visual própria; o componente ItsHoverActionIcon existente é de ações (envio/código), não de logotipos. Os textos extensos dos modais legais não foram traduzidos sem revisão aprovada.

## 2026-10-28

- A raiz do projeto voltou a `main` (`c1aab5f`); o commit P2 não aprovado ficou isolado em `recovery/p2-its-hover-unapproved-0f78d21` e `origin/p2-home-cases-consolidation`, sem upstream de publicação. O stash redundante foi removido após confirmação de que seu conteúdo está na P2.
- `npm run dev` passa a iniciar a experiência pública em `localhost:3101`; revisão editorial exige `npm run dev:content-review`. O lançador registra diretório, branch, commit, estado do worktree, modo e URL, e falha em conflito de porta sem reutilizar ou encerrar processos.
- Os gates de evidências públicas permanecem inalterados: somente conteúdo aprovado é público; pendências e itens em investigação continuam protegidos.

- Reconciled current operating guidance across agent instructions, README, project state, environment templates and the five official Drive documents: Sheets is canonical, ClickUp is not a site-submission integration, the CRM is separate/future, and Onboarding remains disabled and preserved. Older ClickUp routing decisions are explicitly historical; no application code or credential values changed.

- Changed Contact and Talent submissions to Google Sheets-only: no ClickUp task, credentials, lists, SQL outbox, or artificial pending state. Retired their unused PostgreSQL persistence functions and ClickUp task adapters; preserved Onboarding's independent disabled ClickUp/PostgreSQL path. Added fail-closed preflight and staging runner checks; synthetic API tests returned 202 for Contact and Talent, replayed each to the same row, and confirmed cleanup. ClickUp and database were not used.

- Consolidated the repository's agent instructions in root `AGENTS.md`, removed the unreferenced and stale `.ai-agents` runbook, clarified the release steps while Onboarding is disabled, and aligned the live-route checker with the production fail-closed policy. Build and route checks passed; the aggregate test suite remains blocked by `spawn EPERM` and the lint prehook by the Prisma schema-engine proxy connection.

- Hardened uncertain Sheets append recovery: an unrecognized/missing `updates.updatedRange` is marked outcome-unknown, and the staging runner permits one same-key retry that rechecks the Delivery ID before appending. Direct adapter/staging tests passed 18/18 and the current conventional build passed. The prior attempt's response and submission ID were not available, so no external replay or staging write was made.

## 2026-10-27

- Added a fail-closed production release gate for the database-backed Onboarding journey and required explicit availability configuration in deploy preflight. No application data, external integration, or database was accessed.

- Added a gated Sheets canonical submission path for Contact and Talent with stable IDs, delivery tracking, and mocked retry/idempotency coverage; external writes remain disabled. Onboarding retains PostgreSQL for its secure access control plane pending a safe replacement decision.
- Evoluida a candidatura publica ao Banco de Talentos para o contrato v2, com multiplas areas, links profissionais opcionais, perguntas condicionais agrupadas, revisao editavel e preservacao do contrato v1. O operador confirmou 15/15 testes de contrato e persistencia; TypeScript passou. Build isolado e E2E v2 seguem pendentes pela indisponibilidade do `schema-engine` Prisma via proxy local; os testes do agente tambem seguem sujeitos ao bloqueio `spawn EPERM`. Nenhuma integracao externa foi ativada.

- Added server-built, destination-specific Onboarding projections to the existing Sheets/ClickUp outbox; sensitive auth fields, browser-prepared projections, and credential-bearing URLs are excluded, including legacy outbox replays. PostgreSQL remains required for secure session and completion state. Synthetic adapter/store tests: 32/32 PASS; TypeScript PASS; isolated build blocked by spawn EPERM. No external writes.

## 2026-10-19

- Reconciliadas referências documentais após a aposentadoria de documentos históricos: PROJECT_STATE, README e instruções de agentes agora apontam para os mapas atuais de arquitetura, rotas, riscos e ondas. Os 29 arquivos-fonte editoriais ainda referenciados pelo gerador legado não foram restaurados; seu destino permanece pendente.
- Refinada a Home: removida a seção redundante de portfólio em validação, alinhado o mapa de soluções, desativada a troca automática de avaliações e ajustados os links de contato. Os rascunhos EN/ES continuam bloqueados para publicação até revisão linguística; build e 94 testes E2E críticos passaram.
- Atualizada a jornada de Onboarding para apresentação guiada, suporte ao preenchimento pela equipe TAG08 com identificação e confirmação de autorização, e aviso antes de sair com respostas não enviadas. A rota passa o idioma resolvido ao fluxo, sem liberar EN/ES antes da revisão linguística. Testes de rotas, contratos, build e seis cenários E2E passaram.

- Evoluída a jornada de Contato para qualificar novos projetos, clientes atuais e parcerias; novos projetos aceitam múltiplos interesses ou pedido de orientação, mantendo o contrato compatível com envios antigos.

- Reconciliada a foundation cromática aprovada: lime institucional `#DDF81D` e `accent-readable` funcional `#3F5A00`; aliases, derivações digitais e o acento padrão dos avatares externos acompanham os valores aprovados sem promover cores funcionais a institucionais.

## 2026-10-12

- Adicionados os assets locais aprovados da Darker Grotesque (Regular 400, SemiBold 600 e Bold 700) e a licença SIL Open Font License 1.1; a fonte ainda não foi integrada à interface.

## 2026-09-30

- Corrigido o foco de teclado do primeiro servico no painel agrupado do Header.
- Corrigida a superficie de ponteiro do palco editorial da Home sem tornar a camada decorativa interativa.
- Aplicado `ResilientImage` ao hero da Assessoria para evitar imagem quebrada quando o CDN remoto estiver indisponivel.
- Suite critica reexecutada com o build atualizado: 89 testes aprovados em 2,9 minutos, incluindo imagem resiliente, luz editorial e foco de teclado.
- Atualizado o fingerprint de revisao de localizacao do Cliente Onboarding apos as mudancas de conteudo e acessibilidade.
- Corrigido o CTA hero de audiovisual para usar o contrato de rastreamento de links externos.
- `npm test` passou integralmente após as correções.
- Ajustados os tokens de superfície em `src/index.css` para reduzir a massa visual preta e reforçar a hierarquia entre canvas, cards, áreas sutis e bordas.
- Auditorias de cores/contrato visual e suíte crítica (89 testes) passaram após a alteração.
- Padronizado o metadado `M-07 // ASSESSORIA ESTRATÉGICA` na Home para manter consistência editorial.
- Aplicada uma superfície clara na primeira frente de Serviços para criar âncora de leitura e corrigir contraste em fundo dark.
- Suíte crítica reexecutada após o ajuste: 89 testes aprovados.
- Corrigido o estado do CTA dessa superfície para manter texto e ícone claros sobre o botão escuro.
- Reduzida a saturação decorativa da Home em 10 glows, preservando o verde para ações, foco e estados ativos.

## 2026-09-25

- Impedida a entrada de relatórios gerados do Lighthouse no repositório; `.lighthouseci/` passa a ser tratado como artefato de auditoria/CI.
- Refinado o Header para orientar melhor a navegação: serviços agrupados por contexto, CTA de contato visível no mobile, atalho para o conteúdo principal, painel com semântica de região, foco de teclado e redução de movimento respeitados.
- Ajustado o shell para expor `#main-content`, permitindo que o skip link do Header funcione sem alterar a arquitetura das rotas.
- Melhorado o desempenho do indicador de rolagem com atualização por `requestAnimationFrame` e medição responsiva da altura do Header para o drawer mobile.

## 2026-09-18

- Publicada em `/sobre` uma grade institucional com 12 logos de clientes autorizados, protegida pelo gate de evidências por item e rota. A seção não faz alegações de resultado, recomendação pública ou parceria ativa.

## 2026-09-16

- Feita a inicialização da prévia editorial detectar `:3101` já ocupado e orientar a reutilização da aba, evitando o erro técnico `EADDRINUSE` ao executar `npm run dev` duas vezes.
- Feito `npm run dev` abrir a referência editorial em `:3101`; a simulação pública ficou explícita em `npm run dev:public-preview`, na porta `:3212`.
- Corrigida a reescrita de assets públicos pelo proxy de idioma. Os retratos preservados da equipe em `/team/*.jpg` voltaram a ser servidos, com teste de regressão.
- Ignorado o cache `.next-review/` pelo Git para que artefatos de desenvolvimento não contaminem o estado do projeto.
- Corrigida a varredura do Tailwind: ela agora lê somente `src`, impedindo que CSS gerado em caches do Next seja interpretado novamente como classes. O cache editorial corrompido foi recriado e a prévia de revisão voltou a compilar.
- Definida a prévia editorial identificada por “REVISÃO LOCAL — NÃO PUBLICADO” como referência interna de evolução. A prévia pública permanece um recorte deliberado de conteúdo autorizado, sem remover o trabalho preservado.
- Separados os runtimes locais para eliminar a alternância entre versões: a prévia do código-fonte usa `:3212` e `.next-dev`; a prévia editorial usa `:3101` e `.next-review`; Docker permanece em `127.0.0.1:3000` como imagem compilada. O comando de desenvolvimento recusa limpar o cache quando sua porta já está em uso.
- Reconciliada a DEC-001 com o histórico Git: `p0-routing-secret-containment` foi integrada pelo merge `5126504`; `main` é a linha de trabalho atual.
- Reclassificados como pendentes os perfis de equipe em `/sobre`: os dados e a estrutura foram preservados para revisão local, mas deixaram de renderizar publicamente. Nenhuma rota, componente de página, SEO ou melhoria técnica foi revertido.

## 2026-09-15

- Fechada a integração da PR #1 em `main` (commit `5126504`) e transformado `main` no novo checkpoint. Missões futuras usam branches curtas `p<numero>-<tema>`, eliminando a dependência de uma branch de reconciliação já concluída.
- Corrigida a prévia de conteúdo no CI: em checkout destacado ela usa o modo de continuidade próprio de CI, mas em desenvolvimento local ainda exige a branch registrada no checkpoint.
- Isolados os testes públicos de navegador em porta própria, com servidor de produção obrigatório. Eles não reutilizam mais um servidor de desenvolvimento aberto em `:3000`, evitando validar uma versão diferente daquela em revisão.
- Tornado semântico o teste de fallback de idioma: ele confirma URL, idioma e título da página canônica, em vez de congelar a quantidade de subtítulos. Os retratos locais de `/sobre` continuam em `next/image`, mas são servidos diretamente para não depender do otimizador em produção.
- Tornada autônoma a verificação HTTP de rotas: ela inicia e encerra o build de produção em porta isolada no CI/local, ou usa `BASE_URL` em staging. Isso elimina a dependência implícita de um servidor manual em `localhost:3000`.
- Convertidos os retratos da equipe em `/sobre` para `next/image`, mantendo os mesmos assets, textos e critérios de publicação, para cumprir a auditoria de imagens no CI.
- Feito o `lint` gerar o cliente Prisma antes da checagem de tipos. Isso elimina a divergência em que o CI, iniciado sem artefatos locais, tentava resolver imports gerados antes do build.
- Normalizada a assinatura de revisão do onboarding para que a mesma fonte não pareça alterada apenas por trocar `CRLF` por `LF` entre desenvolvimento local e CI.
- Corrigido o gate de continuidade no CI: o checkout agora traz o histórico necessário para validar o commit-base da integração, sem desativar a checagem remota.
- Aprovada e liberada a equipe em `/sobre`, além de mini-cases e depoimentos internos em `/servicos/assessoria-marketing-digital-estrategico`; a autorização é limitada a essas rotas. Home, portfólio e cases indexáveis continuam pendentes.
- Transformada a continuidade em fluxo executável: `npm run continuity:status` valida branch, commit-base e checkpoint; os modos de desenvolvimento exibem essa checagem antes de iniciar e o hook de commit bloqueia alterações de comportamento sem atualização simultânea de estado e changelog.
- Evoluído o gate de evidências para registro estruturado por item, contrato de publicação por rota, relatório `content:status` e prévia local identificada por `npm run dev:content-review`; produção continua excluindo itens pendentes e removidos.
- Adicionados testes que impedem publicação indevida, validam os metadados de aprovação e verificam a diferença entre site público e prévia local.
- Registrada a reconciliação de continuidade: `p0-routing-secret-containment` é a candidata à integração e `main` permanece o destino, sem merge direto nesta etapa.
- Criados `docs/DECISIONS.md` e `docs/ROADMAP.md` para separar decisão, estado e execução futura.
- Atualizado `docs/PROJECT_STATE.md` com a relação real entre branches, alterações locais a preservar, mapa das fontes de conteúdo e conflitos editoriais pendentes.
- Nenhuma página, rota, contrato, asset publicado ou integração foi removido ou alterado nesta etapa.
- Publicado `/llms.txt` como rota estática do Next, com links derivados do registry, proteção contra reescrita pelo `proxy` e verificação de resposta no teste de rotas.
- Criado `docs/CONTENT_EVIDENCE_INVENTORY.md` para tornar rastreáveis pessoas, cases, depoimentos, logos, métricas e imagens que exigem prova antes de uma decisão pública.
- Criado `docs/INTEGRATION_AUDIT.md` para separar os commits por risco e impedir que melhorias técnicas validem automaticamente conteúdo pendente.
- Implementado `src/content/publicEvidence.ts`: equipe, cases, candidatos de portfólio, métricas, mini-cases e depoimentos pendentes permanecem preservados, mas não renderizam nem podem gerar rota ou sitemap até aprovação individual.

## 2026-09-02

- Refinada `/servicos/gestao-de-redes-sociais` com as estruturas oficiais Start, Base e Performance, sem preços, volumes ou escopo universal.
- Retiradas da rota as provas não validadas (`MiniCases` e `TrustTestimonialsSection`), o bloco stock de “especialista”, CTA intermediário e barra de confiança redundante.
- Mantidos diagnóstico, tracking e WhatsApp; vídeo agora só exibe conteúdo oficial live e apresenta estado vazio neutro quando indisponível.
- Revisados FAQ, limites de escopo, ciclo mensal, CTA final, encoding visível e metadados da rota.
- Alinhado o hub `/servicos` ao Índice Oficial do portfólio: quatro categorias públicas substituíram a apresentação equivalente de oito ofertas históricas.
- Retiradas apenas da promoção principal do hub as ofertas pendentes de validação comercial (Assessoria, Process Intelligence, Process Activation e Hospedagem); as rotas existentes foram preservadas.
- Agrupados Reposicionamento Estratégico, Edição de Reels e Unidade Digital/E-commerce nas categorias públicas compatíveis, sem criar rotas, preços ou escopos novos.
- Removidos marquee com texto corrompido, cópia de escopo, CTAs redundantes e `MiniCases` do hub por ausência de fonte de portfólio validada.
- Atualizados FAQ, linguagem do método e metadados de `/servicos` para orientar a decisão antes da contratação.
- Refinada a página `/sobre` sem redesign: equipe não validada foi convertida em competências conectadas; perfis, LinkedIns, marcas e marquee sem fonte institucional foram removidos.
- Consolidada a seção de diferenciais, reduzida a parte inferior de crenças, corrigido o CTA final e atualizados os metadados de `/sobre`.
- Removidos estados, handlers, constantes e imports sem consumidor em `Sobre.tsx`.
- Consolidada a Home sem reconstrução visual: removidas da renderização as redundâncias de método, diferenciais, planos de redes e a segunda galeria de portfólio.
- Ajustada a linguagem do diagnóstico e do bento de diferenciais para eliminar termos técnicos, promessas e estruturas institucionais não comprovadas.
- Bloqueada a exibição de avaliações Google quando a integração não retorna conteúdo live; fallback editorial não é apresentado como prova real.
- Registrado `docs/PROJECT_STATE.md` como checkpoint obrigatório para retomadas da Home e validação de cases.

## 2026-08-17

- Adicionada a matriz de prontidao de localizacao: idiomas estrangeiros publicados precisam de revisao aprovada vinculada a assinatura do conteudo-fonte.
- Removida a pagina resumida que era apresentada como equivalente em EN/ES.
- Adicionado controle de publicacao por rota e idioma em `routeRegistry.ts`.
- URLs de idiomas sem pagina integralmente localizada agora retornam para o canonico PT-BR; sitemap, `hreflang` e indexacao respeitam a mesma regra.
- Mantido o onboarding como fluxo multilíngue publicado, pois ele possui copia e interacao completas nos tres idiomas.
- Adicionados testes de regressao para impedir o retorno de fallback resumido e a exposicao de idiomas nao aprovados.

## 2026-07-09

- Criado `docs/AGENT_ROUTER.md` para decidir o agente principal antes da escolha de skill.
- Criado `docs/AGENTOS_BRIDGE.md` para ligar o repositorio TAG08 ao AgentOS externo sem duplicar autoridade.
- Atualizadas as referencias de arquitetura e decisao para apontar para o bridge e para as fontes reais de agentes e skills.
- Adicionada camada explicita de orquestracao de agentes e skills em `docs/TAG08_KNOWLEDGE_SYSTEM.md`.

## 2026-07-06

- Fechada a decisao de conteudo: `/insights` virou a rota canonica do hub editorial, e `/blog` ficou como alias legado.
- Atualizados links, breadcrumbs, sitemap e metadados para refletir o hub de insights como face publica principal.
- Ajustadas copias auxiliares para reduzir o uso de "blog" onde o projeto ja se posiciona como biblioteca de insights.
- Criada a base editorial com `BlogPost` ligado a servico, note e CTA para suportar o reaproveitamento futuro dos conteudos.
- Adicionado `docs/INSIGHTS_EDITORIAL_RULES.md` com regra de relacionamento, revisao humana e distribuicao.

## 2026-07-03

- Corrigidos erros de JSX que impediam build em `AssessoriaMarketingDigitalEstrategico.tsx` e `ProducaoAudiovisual.tsx`.
- `npm run lint` e `npm run build` passaram novamente.
- `README.md` reescrito com instrucoes reais do projeto.
- `.env.example` alinhado ao fluxo de desenvolvimento local.
- `package.json` ganhou `npm run check` e um `clean` portatil para Windows.
- Os registros externos do AgentOS foram reescritos com encoding correto.

## 2026-06-30

- Implementado controle de `alternates` no `App.tsx` para canonicals e `hreflang` dinamicos.
- Adicionado `hreflang` estatico em `index.html` para `pt-BR`, `en`, `es-ES` e `x-default`.
- Ajustado controle de canonical por idioma sem quebrar o roteador SPA.
- Atualizado o onboarding para contrato versionado, fila local e sincronizacao automatica.
- Endpoint onboarding real em `server/index.ts` com contrato versionado (`server/onboardingContract.ts`) e metricas basicas.
- O onboarding client-side agora separa estados de envio confirmado, fallback local e erro tecnico.
- Implementado fallback seguro em `localStorage` com retencao e retry controlado.
- `routeRegistry` confirmado como fonte canonica e usado por `App.tsx` e `generate-sitemap.ts`.
- Documentacao operacional e de governanca criada ou atualizada:
  - `docs/DECISION_MATRIX.md`
  - `docs/ARCHITECTURE.md`
  - `docs/ROUTES.md`
  - `docs/ONBOARDING_OPERATIONS_PLAYBOOK.md`
- Integracao SEO cross-domain ajustada para o dominio principal e subdominios do ecossistema.
- Resumo do TAG08 Knowledge System incorporado em `docs/TAG08_KNOWLEDGE_SYSTEM.md`.

## Riscos abertos

- Ainda existem trechos de texto com encoding ruim em paginas longas do frontend.
- Falta automacao de smoke test alem do build.
- Landing pages externas seguem fora deste repositorio.
# 2026-11-24

- Consolidada a prévia local em um único renderizador público seguro; removidos os modos e a interface de revisão local. Este estado substitui a orientação histórica de revisão local registrada abaixo. O Quality Gate não chama mais a suíte `test:browser:content-review`, removida junto com esse modo. Os registros pendentes continuam disponíveis nos relatórios de status, enquanto cases e traduções só aparecem após aprovação.
