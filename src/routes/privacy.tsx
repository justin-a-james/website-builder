import { createFileRoute } from "@tanstack/react-router";
import { LegalList, LegalPage, LegalSection, legalLinkClass } from "@/components/site/legal-page";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({
    ...pageHead("/privacy", "Privacy Policy — MOD 12 Web Design & Development", "Read MOD 12's draft Privacy Policy for clear details about inquiries, visitor analytics, hosting, fonts and third-party services.", siteContextFrom(matches)),
    scripts: [jsonLd(breadcrumbSchema("/privacy", "Privacy Policy", siteContextFrom(matches).origin))],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" intro="This plain-language draft explains what this website does with information and which services are involved. It covers this website only, not a separate client agreement.">
      <LegalSection title="When you send an inquiry">
        <p>The inquiry form asks for your name, your email address and a short description of what you need.</p>
        <p>Submitting the form sends those details to the website server. If email delivery is configured, Resend, the email delivery provider, receives the message and your email address so it can deliver the inquiry to <a className={legalLinkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        <p>If email delivery is not configured or fails, the site prepares a pre-filled email for your email app. That fallback sends nothing until you choose to send the email. You can also write to MOD 12 directly.</p>
        <p>MOD 12 uses inquiry information to respond and discuss a possible project. It does not sell that information or use this form to add you to a marketing list.</p>
      </LegalSection>

      <LegalSection title="Visitor analytics">
        <p>Lovable's analytics uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify you. Lovable collects this data for us. <a className={legalLinkClass} href="https://lovable.dev/privacy">Lovable's privacy policy</a> explains how it handles it.</p>
        <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
        <p>On this site, it records:</p>
        <LegalList items={[
          "Pages visited and where visitors came from.",
          "Country, browser, operating system and device type.",
          "How long visitors stay, how fast pages load and errors.",
          "Which buttons and links visitors click.",
        ]} />
        <p>Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
      </LegalSection>

      <LegalSection title="Hosting cookie">
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      </LegalSection>

      <LegalSection title="Fonts and outside links">
        <p>The site loads its DM Sans font from Google Fonts. Your browser requests font files from Google and may cache them. Google receives the technical request, including your IP address and browser information. <a className={legalLinkClass} href="https://policies.google.com/privacy">Google's privacy policy</a> explains its data handling.</p>
        <p>If a link takes you to an outside service, anything you do there is governed by that service's own privacy terms.</p>
      </LegalSection>

      <LegalSection title="What this site does not do">
        <p>This website does not offer visitor accounts, take payments or use advertising trackers.</p>
      </LegalSection>

      <LegalSection title="Your choices and questions">
        <p>You can ask what inquiry information MOD 12 holds, request a correction or deletion, or ask a privacy question by emailing <a className={legalLinkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        <p>Your browser controls let you manage cookies. A Global Privacy Control signal tells Lovable's analytics not to record clicks and other actions.</p>
      </LegalSection>
    </LegalPage>
  );
}
