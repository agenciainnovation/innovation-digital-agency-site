export type ScanDimension = {
  id: string;
  title: string;
  description: string;
  recommendation: string;
  questions: { id: string; text: string }[];
};

export const scanDimensions: ScanDimension[] = [
  {
    id: "posicionamento",
    title: "Posicionamento",
    description: "Clareza sobre valor, público e diferenciação.",
    recommendation: "Reúna o posicionamento em uma narrativa simples e verifique se o time comunica o mesmo valor.",
    questions: [
      { id: "valor", text: "Sua empresa comunica claramente por que um cliente deve escolhê-la?" },
      { id: "publico", text: "O público prioritário e seus problemas estão definidos?" },
    ],
  },
  {
    id: "branding",
    title: "Branding",
    description: "Consistência entre identidade, discurso e experiência.",
    recommendation: "Revise os principais pontos de contato e crie critérios para manter identidade e discurso consistentes.",
    questions: [
      { id: "identidade", text: "A identidade visual é aplicada de forma consistente nos canais?" },
      { id: "reconhecimento", text: "A marca possui elementos reconhecíveis além da logomarca?" },
    ],
  },
  {
    id: "presenca-digital",
    title: "Presença digital",
    description: "Canais, jornadas e facilidade de contato.",
    recommendation: "Mapeie a jornada dos principais canais até o contato e elimine informações divergentes ou caminhos interrompidos.",
    questions: [
      { id: "canais", text: "Os canais digitais apresentam informações atuais e coerentes?" },
      { id: "jornada", text: "Um visitante encontra facilmente o próximo passo para falar com a empresa?" },
    ],
  },
  {
    id: "conteudo",
    title: "Conteúdo",
    description: "Direção editorial e continuidade da comunicação.",
    recommendation: "Defina pilares editoriais ligados ao posicionamento e um ritmo de produção que a equipe consiga sustentar.",
    questions: [
      { id: "planejamento", text: "Existe um planejamento de temas e formatos para os conteúdos?" },
      { id: "objetivo", text: "Os conteúdos têm objetivos claros além de manter o perfil ativo?" },
    ],
  },
  {
    id: "performance",
    title: "Performance",
    description: "Objetivos, indicadores e otimização de aquisição.",
    recommendation: "Conecte campanhas a indicadores de negócio e registre hipóteses, testes e aprendizados de cada ciclo.",
    questions: [
      { id: "indicadores", text: "As campanhas são avaliadas por ações relevantes, não apenas por alcance ou cliques?" },
      { id: "otimizacao", text: "Existe uma rotina de testes e melhorias baseada nos resultados?" },
    ],
  },
  {
    id: "tecnologia",
    title: "Tecnologia",
    description: "Experiência, funcionamento e uso adequado de ferramentas.",
    recommendation: "Avalie velocidade, acessibilidade, mobile e integrações antes de adicionar novas ferramentas à operação.",
    questions: [
      { id: "experiencia", text: "Site e ferramentas funcionam bem no celular e em diferentes dispositivos?" },
      { id: "processos", text: "A tecnologia utilizada simplifica processos sem criar dependências desnecessárias?" },
    ],
  },
  {
    id: "estrategia-comercial",
    title: "Estratégia comercial",
    description: "Conexão entre marketing, oportunidades e atendimento.",
    recommendation: "Defina o que caracteriza uma oportunidade e como marketing e atendimento compartilham responsabilidades.",
    questions: [
      { id: "oportunidades", text: "A empresa acompanha a origem e a qualidade das oportunidades recebidas?" },
      { id: "continuidade", text: "Existe um processo claro para responder e dar continuidade aos contatos?" },
    ],
  },
];

export const scanAnswerOptions = [
  { value: 0, label: "Ainda não" },
  { value: 1, label: "Parcialmente" },
  { value: 2, label: "Sim, de forma consistente" },
] as const;
