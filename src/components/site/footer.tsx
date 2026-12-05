import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { allServices } from "@/lib/services";
import { LINKEDIN_URL, SITE_DESCRIPTION } from "@/lib/site";
import { Arrow, Wordmark } from "./brand";
import { containerClass } from "./cards";
import { companyNav } from "./nav";
import { SecondaryCtas } from "./secondary-ctas";
import { focusRingClass, pillClass, pillTone } from "./styles";

const columnHeading = "mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-on-dark lg:mb-4";
// 44px tap targets on phones and tablets; tighter rows once there is a pointer-sized layout.
const footerLink = `inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-brand-on-dark hover:underline lg:min-h-8 ${focusRingClass}`;
const meta = "text-xs font-semibold uppercase tracking-[0.14em] text-snow/80";

export function SiteFooter({ onStartProject }: { onStartProject: () => void }) {
  return (
    <footer id="contact" className="bg-ink pb-8 pt-12 text-snow lg:pt-20">
      <div className={containerClass}>
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-on-dark">Have a project in mind?</p>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <p className="text-[clamp(3rem,8vw,8rem)] font-semibold leading-none tracking-[-0.065em]">Let’s make it move.</p>
          <Button variant="site" size="site" onClick={onStartProject} className={`shrink-0 ${pillClass} ${pillTone.brand}`}>Start a project <Arrow /></Button>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-snow/20 pt-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr_1.4fr] lg:gap-x-12">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-snow/80">{SITE_DESCRIPTION}</p>
            <p className={`mt-4 ${meta}`}>Nationwide / Remote</p>
          </div>
          <nav aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading" className={columnHeading}>Services</h2>
            <ul className="text-sm">
              {allServices.map((service) => <li key={service.number}><Link to="/services" hash={`service-${service.number}`} className={footerLink}>{service.title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-labelledby="footer-company-heading">
            <h2 id="footer-company-heading" className={columnHeading}>Company</h2>
            <ul className="text-sm">
              {companyNav.map(({ to, name }) => <li key={to}><Link to={to} className={footerLink}>{name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className={columnHeading}>Contact</h2>
            <ul className="text-sm">
              <li><a href={`mailto:${CONTACT_EMAIL}`} className={`${footerLink} break-all`}>{CONTACT_EMAIL}</a></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" className={`${footerLink} gap-2`}>LinkedIn <span aria-hidden="true">↗</span></a></li>
            </ul>
            <div className="mt-4 flex flex-col items-start gap-3"><SecondaryCtas dark /></div>
            <nav aria-labelledby="footer-legal-heading" className="mt-8">
              <h2 id="footer-legal-heading" className={columnHeading}>Legal</h2>
              <ul className="text-sm">
                <li><Link to="/privacy" className={footerLink}>Privacy Policy</Link></li>
                <li><Link to="/terms" className={footerLink}>Terms</Link></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className={`mt-12 flex flex-col gap-2 border-t border-snow/20 pt-6 sm:flex-row sm:items-center sm:justify-between ${meta}`}>
          <p className="flex flex-wrap gap-x-8 gap-y-2"><span>© {new Date().getFullYear()} MOD 12</span><span>Nationwide group</span></p>
          <a href="#top" className={`${footerLink} gap-2 lg:min-h-11`}>Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
