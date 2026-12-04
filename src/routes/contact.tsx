import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { useSiteInquiry } from "@/components/site/layout";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { breadcrumbSchema, jsonLd, pageHead } from "@/lib/site";
import { projectFaqs, projectFaqSchema } from "@/lib/project-offer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute('/contact')({
  head: () => ({ ...pageHead('/contact', 'Contact MOD 12 — Start a Web Project', 'Have a website in mind? Talk with MOD 12 about web design and development. Our group lives across the country and works with clients anywhere.'), scripts: [jsonLd(breadcrumbSchema('/contact', 'Contact')), jsonLd(projectFaqSchema)] }),
  component: Contact,
});
function Contact() {
  const startProject = useSiteInquiry();
  return <><section id="contact-intro" data-hero className="relative px-5 pb-24 pt-44 sm:px-8 lg:px-14 lg:pb-32 lg:pt-56">
    <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
    <div className="relative z-10"><p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/80"><span className="h-px w-10 bg-brand" />Contact MOD 12</p><h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl">Start a <span className="text-brand">project.</span></h1><p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">Have a project in mind? Tell us where you are and where you want to go. A direct conversation with the group designing and building your site.</p><Button variant="site" size="site" onClick={startProject} className="mt-9 rounded-full bg-ink px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-snow">Start a project <Arrow /></Button><div className="mt-16 space-y-5 border-t border-ink/15 pt-6"><a href={`mailto:${CONTACT_EMAIL}`} className="break-words text-2xl font-semibold underline decoration-brand underline-offset-8 sm:text-3xl">{CONTACT_EMAIL}</a><p className="text-sm leading-relaxed text-ink/80">Across the country · Working remotely with clients anywhere</p></div></div>
  </section>
  <section aria-labelledby="faq-heading" className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
      <div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-text">Before you write</p><h2 id="faq-heading" className="max-w-md text-4xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-5xl">Common questions.</h2></div>
      <Accordion type="single" collapsible className="border-t border-ink/15">
        {projectFaqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`} className="border-ink/15">
          <AccordionTrigger className="min-h-11 gap-6 py-6 text-lg font-semibold tracking-[-0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-xl [&>svg]:text-ink">{faq.question}</AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-ink/80">{faq.answer}</AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </div>
  </section></>;
}
