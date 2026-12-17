import type { Project } from "./siteData";
import martinImage from "@/assets/martin-brower-official.jpg.asset.json";
import diaanaImage from "@/assets/diaana-official.png.asset.json";
import quaepImage from "@/assets/quaep-official.jpg.asset.json";
import easeImage from "@/assets/ease-official.jpg.asset.json";
import easeLogo from "@/assets/ease-logo.jpg.asset.json";

// Editorial source: MASTER UPDATE INNOVATION 2.0 supplied by the owner.
// These are drafts, not proof of authorship, scope, results or permission to publish.
const pending = { scope: false, materials: false, attribution: false };
const base = {
  authorized: false, status: "draft" as const, heroImage: "", gallery: [],
  validation: pending, results: [], milestones: [], closing: "", order: 0,
  collection: "featured" as const,
};

export const projectDrafts: Project[] = [
  {
    ...base, authorized: true, status: "published", validation: {scope:true,materials:true,attribution:true}, heroImage: martinImage.url, credits: "Participação conjunta da Agência Innovation e de seus fundadores, conforme informação fornecida pela agência.", slug: "martin-brower", client: "Martin Brower", order: 1,
    category: "Corporate Transformation & Growth", segment: "Corporativo",
    industry: "Logística, Supply Chain e Foodservice", eyebrow: "Corporate transformation / B2B growth",
    officialUrl: "https://www.martinbrower.com.br",
    title: "Grandes operações exigem estratégias à altura de seus desafios.",
    introduction: "Conectando comunicação, presença digital e inteligência de marketing para fortalecer o posicionamento de uma referência global em supply chain e ampliar suas oportunidades de negócio.",
    overview: "Por trás de grandes marcas do foodservice, existe uma operação que conecta pessoas, tecnologia, inteligência e eficiência. A Martin Brower desenvolve soluções de transporte e supply chain para operações de alta complexidade. Mais do que comunicar serviços, o desafio estratégico está em traduzir a complexidade de suas operações em uma proposta de valor clara, relevante e conectada às necessidades do mercado.",
    challenge: "Como transformar a expertise de uma grande operação logística em uma presença digital capaz de fortalecer a marca, ampliar sua relevância e contribuir para a geração de novas oportunidades comerciais? O desafio envolvia conectar comunicação institucional, posicionamento de marca, experiência digital e estratégias de aquisição.",
    strategy: "A proposta estratégica integrou desenvolvimento digital, evolução da comunicação visual, presença nas redes sociais e estratégias de mídia paga. Uma abordagem multidisciplinar orientada a fortalecer a percepção de valor da marca e aproximar suas soluções das necessidades do mercado B2B.",
    solution: "Desenvolvimento de site, rebranding, tráfego pago e social media, conforme escopo informado pela agência, com participação conjunta da Innovation e de seus fundadores.",
    impact: "Quando comunicação e inteligência de marketing caminham juntas, a presença digital deixa de ser apenas institucional e passa a apoiar os objetivos do negócio.",
    services: ["Desenvolvimento de site", "Rebranding", "Tráfego pago", "Social media"],
    closing: "Movendo grandes operações. Conectando novas oportunidades.",
    results: [
      { value: "+600%", label: "Crescimento superior a 600% no engajamento das redes sociais", verified: false, source: "Material institucional fornecido pela Agência Innovation", period: "", comparisonBase: "" },
      { value: "+5", label: "Mais de cinco novas oportunidades comerciais geradas através de tráfego pago em 2025", verified: false, source: "Material institucional fornecido pela Agência Innovation", period: "2025", comparisonBase: "" },
    ],
  },
  {
    ...base, authorized: true, status: "published", validation: {scope:true,materials:true,attribution:true}, heroImage: diaanaImage.url, slug: "diaana-ai", client: "Diaana AI", order: 2,
    category: "Brand Creation & Digital Innovation", segment: "Tecnologia",
    industry: "Inteligência artificial, tecnologia e saúde", eyebrow: "Brand creation / Artificial intelligence",
    officialUrl: "https://diaana.ai/",
    title: "Do nascimento de uma marca à construção de novas possibilidades para a medicina.",
    introduction: "Estratégia, identidade e tecnologia conectadas para dar vida a uma plataforma de inteligência artificial com ambições que ultrapassam fronteiras.",
    overview: "A inteligência artificial está abrindo novas possibilidades para o futuro da medicina. É nesse cenário que nasce a Diaana AI: uma plataforma com o propósito de desenvolver tecnologias capazes de contribuir para o avanço da medicina e facilitar o acesso das pessoas à saúde. Uma proposta que conecta inovação tecnológica a um propósito humano.",
    challenge: "Como transformar uma ideia tecnológica em uma marca capaz de comunicar confiança, inovação e propósito em um segmento tão relevante quanto a saúde? O desafio envolvia construir uma identidade desde sua origem e desenvolver pontos de contato digitais capazes de traduzir a proposta da plataforma.",
    strategy: "A construção da Diaana AI integrou branding, desenvolvimento web e desenvolvimento de aplicativo voltado aos profissionais de medicina. Uma abordagem que conecta a identidade da marca à experiência digital.",
    solution: "Branding, website e aplicativo para profissionais de medicina, conforme escopo informado. As interfaces reais serão apresentadas somente após o recebimento e a validação dos materiais oficiais.",
    impact: "Uma ideia ganhou identidade. Uma identidade ganhou presença digital. E uma marca construída desde sua origem passou a explorar novas possibilidades de expansão internacional. O movimento em direção à Europa não é apresentado como uma operação consolidada.",
    services: ["Branding", "Desenvolvimento de site", "Desenvolvimento de aplicativo"],
    closing: "Ideias que ganham identidade. Tecnologia que ultrapassa fronteiras.",
    milestones: [
      { title: "From zero", description: "Uma marca criada desde sua origem.", verified: false },
      { title: "Digital first", description: "Branding, website e aplicativo integrados à construção da experiência digital.", verified: false },
      { title: "Beyond borders", description: "Uma marca em movimento de expansão para o mercado europeu.", verified: false },
    ],
  },
  {
    ...base, authorized: true, status: "published", validation: {scope:true,materials:true,attribution:true}, heroImage: easeImage.url, gallery: [{src:easeLogo.url,alt:"Identidade oficial do Grupo Ease"}], officialUrl: "https://www.grupoease.com.br/", slug: "grupo-ease", client: "Grupo Ease", order: 3,
    category: "Digital Transformation & Performance", segment: "Tecnologia",
    industry: "Tecnologia e soluções de gestão", eyebrow: "Digital transformation / Performance",
    title: "Uma nova presença digital. Um novo horizonte de crescimento.",
    introduction: "Conectando tecnologia, comunicação e performance para transformar presença digital em oportunidades de negócio.",
    overview: "O Grupo Ease construiu sua atuação através do desenvolvimento de soluções tecnológicas voltadas à gestão e à simplificação de processos administrativos. Em um mercado cada vez mais digital, a excelência de uma solução precisa ser acompanhada por uma presença capaz de comunicar seu valor e alcançar novas oportunidades.",
    challenge: "Como traduzir experiência, conhecimento e inovação tecnológica em uma experiência digital contemporânea, relevante e preparada para gerar novas oportunidades comerciais? O desafio consistia em conectar a maturidade do negócio a uma comunicação mais alinhada às necessidades do mercado digital.",
    strategy: "O projeto reuniu desenvolvimento de uma nova experiência digital, estratégias de mídia paga e comunicação nas redes sociais. A proposta foi integrar esses pontos de contato em uma jornada capaz de ampliar a visibilidade da marca, despertar interesse e favorecer a geração de leads.",
    solution: "Desenvolvimento de site, tráfego pago e social media, conforme escopo informado no briefing. Materiais oficiais apresentam a presença institucional do cliente.",
    impact: "Mais do que modernizar uma presença digital, o projeto demonstra como a integração entre tecnologia, comunicação e performance pode ampliar o potencial de aquisição de um negócio.",
    services: ["Desenvolvimento de site", "Tráfego pago", "Social media"],
    closing: "Transformação digital que se traduz em novas oportunidades.",
    results: [
      { value: "+500%", label: "Crescimento de 500% nas visitas ao novo site", verified: false, source: "Material institucional fornecido pela Agência Innovation", period: "", comparisonBase: "" },
      { value: "+50%", label: "Crescimento de 50% ou mais na geração de leads", verified: false, source: "Material institucional fornecido pela Agência Innovation", period: "", comparisonBase: "" },
    ],
  },
  {
    ...base, authorized: true, status: "published", validation: {scope:true,materials:true,attribution:true}, heroImage: quaepImage.url, slug: "quaep", client: "QUAEP", order: 4,
    category: "Brand Strategy & Innovation", segment: "Tecnologia",
    industry: "Tecnologia, inovação e desenvolvimento humano", eyebrow: "Strategy / New possibilities",
    officialUrl: "https://www.quaep.com.br",
    title: "Grandes ideias precisam de narrativas capazes de conectar mundos.",
    introduction: "Construindo a comunicação de um novo ecossistema digital de conexões, conhecimento e oportunidades.",
    overview: "Toda grande transformação começa com uma ideia. Mas, quando essa ideia propõe novas formas de conectar pessoas, conhecimentos e oportunidades, o desafio vai além de comunicar uma marca. É preciso construir significado. A QUAEP nasce com a proposta de desenvolver um ecossistema digital voltado ao desenvolvimento humano: O Mundo no Mundo.",
    challenge: "Traduzir uma visão ampla em uma narrativa capaz de despertar interesse, gerar identificação e construir reconhecimento, respeitando a fase de desenvolvimento do projeto.",
    strategy: "Conectar posicionamento, criatividade e inteligência estratégica para apresentar ao mundo uma nova possibilidade.",
    solution: "Posicionamento, estratégia de comunicação, storytelling, planejamento editorial e conteúdo digital. Funcionalidades futuras não são apresentadas como disponíveis.",
    impact: "Uma narrativa orientada a conectar ideias, pessoas e possibilidades, sem atribuir indicadores ou resultados comerciais não comprovados.",
    services: ["Posicionamento", "Estratégia de comunicação", "Storytelling", "Planejamento editorial", "Conteúdo digital"],
    closing: "Conectando ideias, pessoas e possibilidades. Um novo mundo começa a ganhar significado.",
  },
  ...[
    { slug: "desire-engenharia", client: "Desire Engenharia", segment: "Corporativo" as const },
    { slug: "sebastyan-color", client: "Sebastyan Color", segment: "Beleza" as const },
    { slug: "gabriel-camargo-imoveis", client: "Gabriel Camargo Imóveis", segment: "Imobiliário" as const },
  ].map((item, index) => ({
    ...base, ...item, order: index + 5, collection: "selected" as const,
    category: "", industry: "", eyebrow: "", title: "", introduction: "",
    overview: "", challenge: "", strategy: "", solution: "", impact: "", services: [],
  })),
];
