# Innovation Website 2.0 — Beyond Marketing

## Diagnóstico da auditoria

**Preservar:** React/Vite/Tailwind, identidade e logo, Lovable Cloud e os envios reais de contato/newsletter, WhatsApp com conversões, GA4 após consentimento, páginas legais e dados centralizados.

**Aprimorar:** direção de arte, navegação por páginas, hierarquia de conteúdo, SEO, acessibilidade, estados de formulários, responsividade, eventos de analytics e performance.

**Reconstruir:** homepage editorial, quatro territórios de soluções, página institucional, portfólio preparado para conteúdo autorizado, briefing comercial em etapas, Business Scan e Insights com artigos completos.

**Retirar da experiência pública:** contadores e depoimentos sem validação, prazo médio não comprovado, splash que bloqueia o conteúdo por três segundos e aparência de cards repetitivos.

**Depende de validação:** logos/imagens e escopo dos seis cases, autorização de marcas, serviços adicionais, faixas de investimento, história/equipe e quaisquer resultados ou depoimentos.

**Integrações e riscos:** leads continuam no banco; campos novos serão aditivos. CMS exige autenticação e permissões próprias, portanto não será simulado nesta etapa. E-mail automático continua dependente de domínio remetente verificado. O site segue como SPA; metadados por rota serão configurados, sem prometer SSR. Nada será publicado em produção automaticamente.

## Implementação

1. **Design system e estrutura**
   - Aplicar preto, branco e amarelo `#FDF922`, com Sora + Inter, grid editorial, composições assimétricas, linhas divisórias e movimento sutil com reduced motion.
   - Novo header sticky com rotas, estado ativo, CTA “Vamos conversar” e menu mobile em tela cheia acessível.
   - Footer completo, navegação consistente, WhatsApp contextual e 404 da marca.

2. **Homepage**
   - Hero com o posicionamento solicitado e elemento gráfico autoral, sem imagem ou vídeo pesado.
   - Soluções, diferenciais, metodologia em seis etapas, manifesto, FAQ e CTA final amarelo.
   - Painéis de marcas, projetos e depoimentos permanecem ocultos até haver conteúdo autorizado.
   - Insights entra somente com artigos completos e links válidos.

3. **Páginas institucionais e soluções**
   - Criar `/solucoes` e as quatro páginas de território, com problema, benefícios, escopo validado, metodologia, FAQ e CTA.
   - Criar `/sobre` com manifesto e posicionamento, sem inventar história, equipe ou datas.
   - Criar `/contato` e preservar `/privacidade` e `/termos`, incluindo o alias `/termos-de-uso`.

4. **Portfólio preparado, sem conteúdo fictício**
   - Criar estrutura editorial de `/projetos` e páginas de case orientadas por dados, com filtros funcionais quando houver projetos publicados.
   - Enquanto os materiais estiverem pendentes, cases ficam como rascunho, fora do menu, sitemap e indexação; nenhum mockup ou logo será inventado.

5. **Conversão real**
   - Briefing `/diagnostico` em etapas, com múltipla seleção, validação, progresso, retorno sem perda, consentimento, honeypot, UTMs e confirmação apenas após gravação real.
   - Estender `leads` de forma aditiva para origem, soluções, objetivo, investimento e consentimento; manter contato e newsletter funcionais.
   - Innovation Business Scan com sete dimensões, pontuação transparente de 0–100, resultado sem exigir dados pessoais e recomendações preliminares.

6. **Insights, SEO e analytics**
   - Listagem editorial com busca/categorias e artigos completos em URLs próprias; CMS autenticado fica registrado como próxima etapa.
   - Metadados exclusivos, canonicals, OG, JSON-LD aplicável, sitemap/robots atualizados e rascunhos com `noindex`.
   - Eventos de serviço, case, CTA, briefing, diagnóstico e lead somente após ações reais, sempre condicionados ao consentimento.

7. **Verificação**
   - Testes das regras de pontuação e submissão; navegação e formulários verificados no navegador.
   - Conferir overflow, menu, teclado e leitura em 320, 375, 390, 768, 1024, 1280, 1440 e 1920 px; revisar logs de build/runtime.

## Fora desta entrega até validação ou infraestrutura

- Publicação de cases, marcas, equipe, números e depoimentos não comprovados.
- CMS administrativo, CRM, agendamento e notificações por e-mail sem credenciais/configuração real.
- Área de clientes, assistente com IA, versão internacional e demais expansões futuras.
