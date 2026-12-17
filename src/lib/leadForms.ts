import { z } from "zod";
import { briefingObjectives, briefingSolutions, investmentOptions } from "@/data/siteData";
export const contactSchema = z.object({
  name: z.string().trim().min(1,"Informe seu nome").max(100),
  company: z.string().trim().max(100),
  email: z.string().trim().email("Informe um e-mail válido").max(255),
  whatsapp: z.string().trim().max(20),
  service: z.string().max(200),
  message: z.string().trim().min(1,"Conte-nos sobre o seu projeto").max(1000),
  lgpd: z.boolean().refine(value=>value,"Autorize o contato para continuar"),
});
export const briefingSchema = contactSchema.extend({
  solutions: z.array(z.string()).min(1,"Escolha ao menos uma solução").refine(items=>items.every(item=>briefingSolutions.includes(item)),"Escolha uma solução disponível"),
  objective: z.string().refine(value=>briefingObjectives.includes(value),"Escolha seu objetivo"),
  investment: z.string().refine(value=>investmentOptions.includes(value),"Escolha uma opção de investimento"),
  company: z.string().trim().min(1,"Informe sua empresa").max(100),
  whatsapp: z.string().trim().min(8,"Informe um telefone para contato").max(20),
  role: z.string().trim().max(100),
  website: z.string().trim().max(255),
  message: z.string().trim().max(1000),
});
export type ContactData = z.infer<typeof contactSchema>;
export type BriefingData = z.infer<typeof briefingSchema>;
export const emptyContact:ContactData={name:"",company:"",email:"",whatsapp:"",service:"",message:"",lgpd:false};
export const emptyBriefing:BriefingData={...emptyContact,solutions:[],objective:"",investment:"",role:"",website:""};
export const createLeadPayload = (data:ContactData,source:string) => ({name:data.name,email:data.email,company:data.company||null,whatsapp:data.whatsapp||null,service:data.service||null,message:data.message,source,consent_at:new Date().toISOString()});

export const createLeadAttribution = (sourcePage: string, caseOrigin: string | null) => ({
  source_page: sourcePage.startsWith("/") && !sourcePage.startsWith("//") ? sourcePage.split(/[?#]/)[0].slice(0,255) : null,
  case_origin: caseOrigin && /^[a-z0-9-]{1,120}$/.test(caseOrigin) ? caseOrigin : null,
});
