import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/data/siteData";
const FAQSection = () => (
  <section id="faq" className="border-t border-border py-20 lg:py-28"><div className="editorial-container grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><p className="eyebrow mb-6 text-muted-foreground">A few answers</p><h2 className="display-md font-medium">Antes da próxima conversa.</h2></div><Accordion type="single" collapsible className="lg:col-span-8">{faqItems.map((item,index) => <AccordionItem key={item.question} value={`faq-${index}`} className="border-border"><AccordionTrigger className="min-h-16 py-6 text-left font-sans text-base font-medium hover:text-primary hover:no-underline">{item.question}</AccordionTrigger><AccordionContent className="max-w-3xl pb-6 text-base leading-relaxed text-muted-foreground">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>
);
export default FAQSection;
