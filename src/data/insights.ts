export type InsightBlock = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type InsightArticle = {
  slug: string;
  category: "Branding" | "Marketing" | "Growth" | "Tecnologia";
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  blocks: InsightBlock[];
};

// Conteúdo editorial autoral. A data representa a publicação deste material no site.
export const articles: InsightArticle[] = [
  {
    slug: "marca-preparada-proxima-fase",
    category: "Branding",
    title: "Sua marca está preparada para a próxima fase do seu negócio?",
    excerpt:
      "Crescer muda a forma como uma empresa precisa se apresentar. Entenda os sinais de que posicionamento, discurso e identidade precisam evoluir juntos.",
    author: "Equipe Innovation",
    publishedAt: "2026-12-11",
    blocks: [
      {
        heading: "Quando o negócio muda, a marca também precisa mudar",
        paragraphs: [
          "Uma marca pode funcionar bem no início de uma empresa e, ainda assim, não sustentar seu próximo momento. Novos públicos, novos canais, um portfólio maior ou uma operação mais complexa alteram o que precisa ser comunicado.",
          "Isso não significa abandonar tudo o que já foi construído. Significa identificar quais elementos continuam verdadeiros e quais deixaram de expressar a dimensão atual do negócio.",
        ],
      },
      {
        heading: "Sinais que merecem atenção",
        paragraphs: [
          "O primeiro sinal costuma aparecer na conversa comercial: pessoas diferentes explicam a empresa de maneiras diferentes. O segundo aparece nos canais digitais, quando cada peça parece pertencer a uma marca distinta.",
        ],
        bullets: [
          "O discurso descreve serviços, mas não deixa claro o valor entregue.",
          "A identidade visual não acompanha o posicionamento desejado.",
          "O time depende de interpretações pessoais para falar sobre a marca.",
          "Campanhas e conteúdos não sustentam uma ideia comum ao longo do tempo.",
        ],
      },
      {
        heading: "Evoluir com critério",
        paragraphs: [
          "Uma revisão de marca começa por diagnóstico. É preciso compreender a percepção atual, a estratégia do negócio e os pontos de contato mais importantes antes de alterar símbolos, cores ou mensagens.",
          "O objetivo não é parecer uma empresa diferente a cada campanha. É construir uma base reconhecível para que cada nova comunicação amplie, e não reinicie, o significado da marca.",
        ],
      },
    ],
  },
  {
    slug: "trafego-pago-nao-e-suficiente",
    category: "Growth",
    title: "Por que investir em tráfego pago não é suficiente para vender mais?",
    excerpt:
      "Mídia pode gerar visitas, mas a conversão depende do encontro entre público, oferta, mensagem, experiência e continuidade comercial.",
    author: "Equipe Innovation",
    publishedAt: "2026-12-11",
    blocks: [
      {
        heading: "O clique é uma etapa, não o resultado",
        paragraphs: [
          "Uma campanha pode apresentar uma oferta e atrair uma pessoa para um canal da empresa. Depois do clique, entram em cena a clareza da página, a confiança na marca, a adequação da oferta e a qualidade do atendimento.",
          "Avaliar somente o custo do clique esconde essas etapas. Uma análise útil acompanha o percurso até a ação que realmente importa para o negócio.",
        ],
      },
      {
        heading: "Cinco pontos conectados à performance",
        paragraphs: [
          "Antes de aumentar o investimento, vale verificar se os elementos que recebem e transformam a demanda estão preparados.",
        ],
        bullets: [
          "Público: a segmentação considera contexto e intenção, não apenas alcance.",
          "Mensagem: o anúncio apresenta uma proposta compreensível e coerente.",
          "Destino: a página confirma a promessa e facilita o próximo passo.",
          "Conversão: formulários e canais de contato funcionam sem fricção desnecessária.",
          "Continuidade: o time comercial consegue receber e qualificar as oportunidades.",
        ],
      },
      {
        heading: "Otimização é um ciclo de aprendizado",
        paragraphs: [
          "Nem toda hipótese funcionará na primeira tentativa. O trabalho consistente registra o que foi testado, compara resultados dentro do mesmo contexto e transforma os achados em próximos testes.",
          "Tráfego pago é mais útil quando participa de um sistema de crescimento. Sozinho, ele amplifica tanto os pontos fortes quanto as fragilidades da jornada.",
        ],
      },
    ],
  },
  {
    slug: "inteligencia-artificial-marketing",
    category: "Marketing",
    title: "Como a inteligência artificial está transformando o marketing das empresas",
    excerpt:
      "Entre automação e criação, o valor da IA aparece quando tecnologia, critério humano e contexto de negócio trabalham juntos.",
    author: "Equipe Innovation",
    publishedAt: "2026-12-11",
    blocks: [
      {
        heading: "Mais velocidade exige mais direção",
        paragraphs: [
          "Ferramentas de inteligência artificial podem apoiar pesquisa, organização de informações, variações de conteúdo e análise de dados. Essa velocidade só é útil quando existe uma direção clara para o que deve ser produzido e avaliado.",
          "Sem critérios de marca e qualidade, a empresa corre o risco de produzir mais conteúdo, porém com menos relevância e consistência.",
        ],
      },
      {
        heading: "Onde a tecnologia pode contribuir",
        paragraphs: [
          "A aplicação deve partir de uma necessidade real. Em vez de adotar uma ferramenta por novidade, identifique tarefas repetitivas, pontos de demora ou informações que hoje não são aproveitadas.",
        ],
        bullets: [
          "Organizar referências e hipóteses para uma etapa de pesquisa.",
          "Criar variações que depois passam por curadoria e revisão humana.",
          "Resumir dados para apoiar perguntas de análise.",
          "Automatizar fluxos quando regras, responsabilidades e exceções estão claras.",
        ],
      },
      {
        heading: "Responsabilidade continua humana",
        paragraphs: [
          "Informações precisam ser verificadas, dados pessoais exigem cuidado e decisões de comunicação continuam sujeitas ao contexto. A tecnologia não substitui responsabilidade editorial nem conhecimento do negócio.",
          "O diferencial não está em declarar que uma empresa usa IA. Está em aplicá-la com propósito, governança e uma experiência melhor para as pessoas.",
        ],
      },
    ],
  },
  {
    slug: "site-vitrine-ou-ferramenta-de-vendas",
    category: "Tecnologia",
    title: "Seu site é uma vitrine ou uma ferramenta de vendas?",
    excerpt:
      "Um site comercial não precisa parecer uma sequência de botões. Ele precisa esclarecer valor, reduzir dúvidas e conduzir a uma conversa possível.",
    author: "Equipe Innovation",
    publishedAt: "2026-12-11",
    blocks: [
      {
        heading: "Apresentar não é necessariamente conduzir",
        paragraphs: [
          "Um site pode reunir informações institucionais e ainda deixar o visitante sem saber qual serviço procurar, por que aquela empresa é adequada ou como iniciar uma conversa.",
          "Uma ferramenta de vendas organiza essas respostas em uma jornada. O visitante reconhece seu problema, entende a proposta, encontra evidências válidas e visualiza o próximo passo.",
        ],
      },
      {
        heading: "A estrutura vem antes do efeito visual",
        paragraphs: [
          "Animações e imagens podem enriquecer uma experiência, mas não corrigem uma arquitetura confusa. Antes da direção visual, é importante definir quem chega ao site, o que essa pessoa precisa compreender e quais ações fazem sentido em cada etapa.",
        ],
        bullets: [
          "Uma proposta clara logo na abertura.",
          "Serviços explicados pelos desafios que ajudam a resolver.",
          "Conteúdo e evidências que sustentem a credibilidade.",
          "Formulários com apenas as informações necessárias.",
          "Páginas rápidas, acessíveis e confortáveis no celular.",
        ],
      },
      {
        heading: "Medir para melhorar, não para vigiar",
        paragraphs: [
          "Com consentimento e minimização de dados, a análise de navegação pode mostrar onde existem dúvidas ou abandono. O objetivo é melhorar a experiência, não coletar informações sem finalidade.",
          "Um site comercial nunca fica pronto para sempre. Ele evolui com a oferta, com as perguntas dos clientes e com os aprendizados obtidos em cada ciclo.",
        ],
      },
    ],
  },
];
