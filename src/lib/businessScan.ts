import { scanDimensions } from "@/data/businessScan";

export type ScanAnswers = Record<string, number>;

export type ScanResult = {
  overall: number;
  level: string;
  dimensions: {
    id: string;
    title: string;
    score: number;
    recommendation: string;
  }[];
  strengths: string[];
  opportunities: string[];
};

export const getMaturityLevel = (score: number): string => {
  if (score < 20) return "Inicial";
  if (score < 40) return "Em desenvolvimento";
  if (score < 60) return "Intermediário";
  if (score < 80) return "Avançado";
  return "Alta maturidade";
};

export const calculateScan = (answers: ScanAnswers): ScanResult => {
  const dimensions = scanDimensions.map((dimension) => {
    const total = dimension.questions.reduce(
      (sum, question) => sum + Math.max(0, Math.min(2, answers[`${dimension.id}.${question.id}`] ?? 0)),
      0,
    );
    const max = dimension.questions.length * 2;
    return {
      id: dimension.id,
      title: dimension.title,
      score: Math.round((total / max) * 100),
      recommendation: dimension.recommendation,
    };
  });

  const overall = Math.round(
    dimensions.reduce((sum, dimension) => sum + dimension.score, 0) / dimensions.length,
  );

  return {
    overall,
    level: getMaturityLevel(overall),
    dimensions,
    strengths: dimensions.filter((dimension) => dimension.score >= 75).map((dimension) => dimension.title),
    opportunities: dimensions.filter((dimension) => dimension.score < 50).map((dimension) => dimension.title),
  };
};
