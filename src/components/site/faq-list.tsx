import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { projectFaqs } from "@/lib/project-offer";

/** The shared FAQ accordion, used on /contact (all entries) and in the homepage pricing block (a subset). */
export function FaqList({ faqs = projectFaqs }: { faqs?: typeof projectFaqs }) {
  return (
    <Accordion type="single" collapsible className="border-t border-ink/15">
      {faqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`} className="border-ink/15">
        <AccordionTrigger className="min-h-11 gap-6 py-6 text-lg font-semibold tracking-[-0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-xl [&>svg]:text-ink">{faq.question}</AccordionTrigger>
        <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-ink/80">{faq.answer}</AccordionContent>
      </AccordionItem>)}
    </Accordion>
  );
}
