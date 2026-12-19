import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, legalLinkClass } from "@/components/site/legal-page";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({
    ...pageHead("/terms", "Terms of Use — MOD 12 Web Design & Development", "Read MOD 12's draft website Terms of Use, covering inquiries, website content, outside links and acceptable use in plain language.", siteContextFrom(matches)),
    scripts: [jsonLd(breadcrumbSchema("/terms", "Terms of Use", siteContextFrom(matches).origin))],
  }),
  component: TermsOfUse,
});

function TermsOfUse() {
  return (
    <LegalPage title="Terms of Use" intro="These plain-language terms apply to browsing this website and sending an inquiry. A client project is governed by its own separate proposal and agreement.">
      <LegalSection title="Using this website">
        <p>You may use this site to learn about MOD 12 and make an inquiry. Do not misuse the site, try to disrupt it, attempt unauthorized access or use it for anything unlawful.</p>
      </LegalSection>

      <LegalSection title="Inquiries are not project agreements">
        <p>Sending an inquiry or requesting an introductory call does not create a client relationship or commit either side to a project. Scope, timing, responsibilities and other project terms are agreed separately before work begins.</p>
        <p>Website content about services and starting points is general information, not a binding proposal for your project.</p>
      </LegalSection>

      <LegalSection title="Information you send">
        <p>Only send information you have the right to share. Please avoid sending sensitive or confidential material through the inquiry form.</p>
        <p>MOD 12 uses inquiry details to respond and discuss a possible project, as explained in the <Link to="/privacy" className={legalLinkClass}>Privacy Policy</Link>.</p>
      </LegalSection>

      <LegalSection title="Website content and ownership">
        <p>The site's text, design and branding belong to MOD 12 or the respective rights holders. You may view and share links to the site, but may not copy or reuse its content or branding without permission unless the law allows it.</p>
        <p>Ownership and handover terms for client work are set out in the relevant project agreement.</p>
      </LegalSection>

      <LegalSection title="Outside services and links">
        <p>The site may link to outside services. MOD 12 does not control their content, availability or practices. Their own terms apply when you use them.</p>
      </LegalSection>

      <LegalSection title="Availability and general information">
        <p>MOD 12 aims to keep the website useful and accurate, but content can change and the site may sometimes be unavailable. To the extent the law allows, the site is provided without a guarantee that it will always be complete, error-free or uninterrupted.</p>
      </LegalSection>

      <LegalSection title="Responsibility">
        <p>To the extent the law allows, MOD 12 is not responsible for indirect or consequential loss arising from use of, or inability to use, this website. Nothing in these terms excludes a right or responsibility that cannot legally be excluded.</p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>These terms may be updated as the website changes. The preparation date at the top shows the version of this draft.</p>
        <p>Questions about these terms can be sent to <a className={legalLinkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
