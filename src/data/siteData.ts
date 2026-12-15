// Agência Innovation — conteúdo institucional e configuração central.
// Projetos, marcas, números e depoimentos só entram aqui após validação.

import { articles } from "./insights";
import { projectDrafts } from "./projects";
import { getPublishedProjects, getVerifiedResults } from "@/lib/projects";

export const siteConfig = {
  name: "Agência Innovation",
  shortName: "Innovation",
  concept: "Beyond Marketing",
  tagline: "Inovação que conecta marcas ao futuro.",
  description:
    "Conectamos estratégia, criatividade e tecnologia para construir marcas relevantes, experiências digitais e novas possibilidades de crescimento.",
  logo: "/lovable-uploads/970e164c-a7ec-484d-ad21-3d7252fd1cda.png",
  url: "https://innovation-digital-agency-site.lovable.app",
  cnpj: "",
};

export const contact = {
  email: "contato@agenciainnovation.com.br",
  whatsappNumber: "5511973473423",
  whatsappDisplay: "(11) 97347-3423",
  whatsappMessage:
    "Olá! Vim pelo site da Agência Innovation e quero conversar sobre um projeto.",
  location: "São Paulo, SP — Atendimento em todo Brasil",
};

export const whatsappLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;

export const socials = {
  instagram: "https://instagram.com/agenciainnovationbr",
  facebook: "https://facebook.com/agenciainnovationbr",
  linkedin: "https://linkedin.com/company/agenciainnovationbr",
  x: "@agenciainnovationbr",
};

export const tracking = {
  gaId: "G-NS21VWCHNF",
  metaPixelId: "",
};

export const flags = {
  showLogos: false,
  showCases: false,
  showTeam: false,
  showTestimonials: false,
  showInvestmentRanges: false,
};

export type Solution = {
  slug: string;
  number: string;
  territory: string;
  title: string;
  headline: string;
  description: string;
  problem: string;
  benefits: string[];
  services: string[];
  faq: { question: string; answer: string }[];
};

// Escopo inicial limitado aos serviços já apresentados pela agência.
// Serviços adicionais do briefing entram somente após confirmação comercial.
export const solutions: Solution[] = [
  {
    slug: "branding",
    number: "01",
    territory: "Branding & Creative",
    title: "Branding e posicionamento",
    headline: "Marcas que não apenas existem. Marcas que significam.",
    description:
      "Construímos marcas relevantes, autênticas e memoráveis, com identidade e posicionamento conectados ao negócio.",
    problem:
      "Quando uma marca não comunica claramente quem é, o que oferece e por que importa, cada canal passa a contar uma história diferente. Branding organiza essa percepção e cria consistência para a empresa crescer com identidade própria.",
    benefits: [
      "Clareza para comunicar o valor do negócio.",
      "Consistência entre discurso, identidade e experiência.",
      "Diferenciação construída a partir da essência da marca.",
      "Uma base sólida para campanhas, conteúdo e canais digitais.",
    ],
    services: ["Branding", "Rebranding", "Identidade visual", "Direção criativa", "Design gráfico", "Posicionamento", "Comunicação visual"],
    faq: [
      {
        question: "Branding é apenas criar uma logomarca?",
        answer:
          "Não. A identidade visual é uma das expressões da marca. O trabalho também considera posicionamento, discurso e consistência de comunicação, conforme o escopo contratado.",
      },
      {
        question: "É possível revisar uma marca que já existe?",
        answer:
          "Sim. Primeiro avaliamos o que já foi construído, o que precisa ser preservado e quais pontos precisam evoluir. A profundidade da revisão é definida no diagnóstico.",
      },
    ],
  },
  {
    slug: "marketing-digital",
    number: "02",
    territory: "Digital Marketing & Content",
    title: "Marketing digital e conteúdo",
    headline: "Conexões reais começam com uma comunicação relevante.",
    description:
      "Conectamos marcas às pessoas certas por meio de comunicação estratégica, conteúdo e presença digital consistente.",
    problem:
      "Publicar com frequência não significa necessariamente construir relevância. Sem uma direção editorial, a comunicação perde continuidade e fica desconectada dos objetivos do negócio.",
    benefits: [
      "Conteúdo conectado ao posicionamento e aos objetivos comerciais.",
      "Presença digital mais consistente entre canais.",
      "Planejamento para transformar ideias em uma rotina viável de comunicação.",
      "Leitura dos aprendizados para orientar os próximos ciclos.",
    ],
    services: [
      "Social media",
      "Planejamento editorial",
      "Produção de conteúdo",
      "Copywriting", "Storytelling", "Produção audiovisual", "Vídeos e podcasts",
      "Campanhas digitais",
    ],
    faq: [
      {
        question: "A Innovation cria conteúdo para todas as redes?",
        answer:
          "Os canais são escolhidos conforme o público, os objetivos e a capacidade de operação de cada empresa. Não é necessário estar em todas as redes para construir uma presença relevante.",
      },
      {
        question: "O planejamento editorial faz parte do serviço?",
        answer:
          "Sim, quando social media e conteúdo fazem parte do escopo. O planejamento organiza temas, formatos, frequência e objetivos de cada canal.",
      },
    ],
  },
  {
    slug: "growth-performance",
    number: "03",
    territory: "Growth & Performance",
    title: "Growth e performance",
    headline: "Crescimento não acontece por acaso. Ele é construído com estratégia.",
    description:
      "Transformamos inteligência de marketing em oportunidades de crescimento, com campanhas, aquisição e aprendizado contínuo.",
    problem:
      "Investir em mídia sem conectar público, mensagem, página de destino e acompanhamento pode gerar movimento sem gerar aprendizado. Performance exige visão do percurso completo, não apenas dos anúncios.",
    benefits: [
      "Campanhas conectadas a objetivos claros de negócio.",
      "Leitura integrada de mídia, conversão e qualidade das oportunidades.",
      "Hipóteses e otimizações orientadas pelos dados disponíveis.",
      "Visibilidade sobre o que está sendo testado e aprendido.",
    ],
    services: [
      "Tráfego pago",
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads", "Funis de conversão", "Inteligência de mercado",
      "SEO",
      "Geração de leads",
      "Consultoria estratégica",
    ],
    faq: [
      {
        question: "Existe garantia de resultado em campanhas?",
        answer:
          "Não. Resultados dependem de mercado, oferta, investimento, concorrência e outros fatores. O trabalho é conduzido com planejamento, acompanhamento e otimização, sem promessas de desempenho garantido.",
      },
      {
        question: "As contas de anúncio pertencem a quem?",
        answer:
          "A estrutura de acesso e propriedade dos ativos é alinhada antes do início do trabalho e registrada na proposta comercial.",
      },
    ],
  },
  {
    slug: "tecnologia",
    number: "04",
    territory: "Technology & Experience",
    title: "Tecnologia e experiência",
    headline: "Tecnologia que transforma possibilidades em experiências.",
    description:
      "Desenvolvemos experiências digitais que aproximam marcas e pessoas, unindo clareza, usabilidade e objetivos de conversão.",
    problem:
      "Um site pode ser visualmente atraente e ainda assim dificultar a compreensão, a navegação ou o contato. Experiência digital é a combinação entre conteúdo, interface, tecnologia e um próximo passo claro.",
    benefits: [
      "Jornadas mais claras para diferentes perfis de visitante.",
      "Interfaces pensadas para dispositivos móveis e desktop.",
      "Conteúdo, design e desenvolvimento conectados desde o início.",
      "Estrutura preparada para medição e evolução.",
    ],
    services: ["Desenvolvimento de sites", "Landing pages", "E-commerce", "UX/UI Design", "Automação", "Integrações", "Soluções digitais"],
    faq: [
      {
        question: "Todo projeto inclui uma landing page?",
        answer:
          "Não. O formato é definido pelo objetivo: uma landing page pode atender uma campanha específica, enquanto um site institucional organiza uma presença digital mais ampla.",
      },
      {
        question: "O site é pensado para celular?",
        answer:
          "Sim. A experiência mobile é considerada desde a estrutura, com navegação, leitura e formulários adaptados aos diferentes tamanhos de tela.",
      },
    ],
  },
];

export const services = solutions.flatMap((solution) =>
  solution.services.map((service) => ({
    id: `${solution.slug}-${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    icon: "Target",
    title: service,
    description: solution.description,
  })),
);

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "Compreendemos o negócio, o mercado, o público e os desafios.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "Definimos objetivos, posicionamento, prioridades e direcionamento.",
  },
  {
    step: "03",
    title: "Create",
    description: "Desenvolvemos a direção criativa e construímos as soluções.",
  },
  {
    step: "04",
    title: "Execute",
    description: "Implementamos o plano de forma estruturada e integrada.",
  },
  {
    step: "05",
    title: "Measure",
    description: "Monitoramos os indicadores relevantes para cada objetivo.",
  },
  {
    step: "06",
    title: "Evolve",
    description: "Transformamos aprendizados em otimização e evolução contínua.",
  },
];

export const differentials = [
  {
    title: "Inteligência estratégica",
    description:
      "Decisões começam pelo contexto do negócio, não por uma lista de serviços prontos.",
  },
  {
    title: "Criatividade com propósito",
    description:
      "Cada escolha criativa precisa tornar a mensagem mais clara, relevante e memorável.",
  },
  {
    title: "Tecnologia aplicada",
    description:
      "Usamos tecnologia para melhorar experiências e processos, não como decoração.",
  },
  {
    title: "Comunicação integrada",
    description:
      "Marca, conteúdo, mídia e canais digitais trabalham com uma mesma direção.",
  },
  {
    title: "Orientação a resultados",
    description:
      "Objetivos e indicadores são definidos sem promessas artificiais de desempenho.",
  },
  {
    title: "Evolução contínua",
    description:
      "Cada ciclo gera aprendizado para refinar prioridades, mensagens e experiências.",
  },
];

export const values = [
  {
    title: "Questionar para avançar",
    description: "Olhamos além do óbvio para encontrar caminhos mais relevantes.",
  },
  {
    title: "Criar com intenção",
    description: "Forma e conteúdo existem para comunicar algo com clareza.",
  },
  {
    title: "Trabalhar com transparência",
    description: "Escopo, critérios e aprendizados devem ser compreendidos por todos.",
  },
  {
    title: "Construir o próximo",
    description: "Cada entrega deve abrir possibilidades, não encerrar a evolução.",
  },
];

export const faqItems = [
  {
    question: "Quais serviços a Innovation oferece?",
    answer:
      "Atuamos em quatro territórios: Branding & Creative, Digital Marketing & Content, Growth & Performance e Technology & Experience. O escopo de cada projeto é definido conforme os desafios e os serviços disponíveis para cada necessidade.",
  },
  {
    question: "A Innovation atende empresas de diferentes segmentos?",
    answer:
      "Sim. O ponto de partida é entender o modelo de negócio, o público e o momento da empresa. Essa leitura orienta as soluções, em vez de aplicar o mesmo formato a todos os segmentos.",
  },
  {
    question: "Como funciona a contratação?",
    answer:
      "Começamos com uma conversa para compreender o contexto. Depois, apresentamos escopo, etapas, prazos, responsabilidades e condições comerciais em uma proposta para avaliação.",
  },
  {
    question: "É possível contratar serviços individualmente?",
    answer:
      "Sim, quando a contratação individual fizer sentido para o objetivo apresentado. Se identificarmos dependências importantes, explicamos antes da proposta.",
  },
  {
    question: "Como funciona o planejamento estratégico?",
    answer:
      "Reunimos informações sobre negócio, mercado, público e presença digital. A partir desse diagnóstico, definimos prioridades, canais, mensagens e indicadores adequados ao projeto.",
  },
  {
    question: "Como os resultados são acompanhados?",
    answer:
      "Os indicadores e a periodicidade de acompanhamento são definidos conforme o escopo. O objetivo é tornar visível o que foi executado, o que os dados indicam e quais serão os próximos passos.",
  },
  {
    question: "Como solicitar uma proposta?",
    answer:
      "Você pode preencher o briefing comercial, enviar uma mensagem pela página de contato ou chamar a equipe pelo WhatsApp. A conversa inicial não gera compromisso de contratação.",
  },
];

export const briefingSolutions = [
  "Branding e identidade visual",
  "Social media e conteúdo",
  "Tráfego pago e performance",
  "Sites e e-commerce",
  "Automação e tecnologia",
  "Consultoria estratégica",
  "Ainda não sei",
];

export const briefingObjectives = [
  "Crescer minhas vendas",
  "Fortalecer minha marca",
  "Lançar um novo negócio",
  "Melhorar minha presença digital",
  "Modernizar minha empresa",
  "Gerar novas oportunidades",
  "Outro",
];

export const investmentRanges = [
  "Até R$ 2.000",
  "R$ 2.000 a R$ 5.000",
  "R$ 5.000 a R$ 10.000",
  "R$ 10.000 a R$ 20.000",
  "Acima de R$ 20.000",
  "Preciso de orientação",
];

export const investmentOptions = flags.showInvestmentRanges
  ? investmentRanges
  : ["Preciso de orientação", "Prefiro conversar sobre investimento"];

export type Project = {
  slug: string;
  client: string;
  category: string;
  segment: "Tecnologia" | "Corporativo" | "Imobiliário" | "Beleza";
  title: string;
  overview: string;
  challenge: string;
  strategy: string;
  solution: string;
  impact: string;
  services: string[];
  year?: string;
  credits?: string;
  officialUrl?: string;
  heroImage: string;
  gallery: { src: string; alt: string }[];
  authorized: boolean;
  status: "draft" | "published";
  collection: "featured" | "selected";
  order: number;
  industry: string;
  eyebrow: string;
  introduction: string;
  closing: string;
  validation: { scope: boolean; materials: boolean; attribution: boolean };
  results: { value: string; label: string; verified: boolean; source: string; period: string; comparisonBase: string }[];
  milestones: { title: string; description: string; verified: boolean }[];
};

// Nenhum case é publicado sem materiais, escopo e autorização confirmados.
export const projects: Project[] = projectDrafts;
export const publishedProjects = getPublishedProjects(projects);
export const verifiedProjectResults = getVerifiedResults(projects);
export const portfolioCopy = {
  eyebrow: "Success stories",
  headline: "Grandes desafios. Estratégias inteligentes. Transformações reais.",
  introduction: "Acreditamos que grandes projetos começam com grandes perguntas.",
  paragraphs: [
    "Por isso, mergulhamos na realidade de cada negócio para conectar estratégia, criatividade e tecnologia a desafios que exigem mais do que soluções convencionais.",
    "Da construção de novas marcas à transformação digital de grandes operações. Da geração de oportunidades comerciais à expansão de negócios para novos mercados.",
    "Cada projeto carrega uma história. Cada estratégia possui um propósito. Cada resultado representa uma nova possibilidade.",
  ],
  ctaHeadline: "O próximo grande case pode ser o seu.",
  ctaDescription: "Vamos conectar estratégia, criatividade e tecnologia ao próximo capítulo do seu negócio?",
};

export const clientLogos: { name: string; logo: string; authorized: boolean }[] = [];
export const testimonials: {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  photo?: string;
  authorized: boolean;
}[] = [];
export const team: { name: string; role: string; photo?: string }[] = [];
export const cases: {
  segment: string;
  challenge: string;
  action: string;
  result: string;
}[] = [];

// Legado mantido vazio para impedir que números antigos voltem à interface.
export const heroStats: { value: number; prefix: string; suffix: string; label: string }[] = [];
export const statsStrip: {
  value: number | null;
  prefix?: string;
  suffix?: string;
  display?: string;
  label: string;
}[] = [];
export const companiesCount = 0;
export const deliveryTime = "";
export const businessTypes: {
  id: string;
  label: string;
  challenge: string;
  services: string[];
}[] = [];

export { articles };
export type { InsightArticle } from "./insights";
