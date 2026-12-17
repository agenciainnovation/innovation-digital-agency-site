import { z } from "zod";
export const commercialStatuses = ["Novo","Aguardando contato","Em atendimento","Reunião agendada","Proposta enviada","Em negociação","Convertido","Perdido"] as const;
export const commercialStatusSchema = z.enum(commercialStatuses);
export const recipientsSchema = z.array(z.string().trim().email()).max(10);
export const interactionSchema = z.string().trim().min(1).max(2000);
export const csvCell = (value: unknown) => {
  const text=String(value??"");
  const safe=/^[\s]*[=+@-]/.test(text)?`'${text}`:text;
  return `"${safe.replace(/"/g,'""')}"`;
};
