import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { allServices } from "@/lib/services";
import { Arrow, Wordmark } from "./brand";
import { companyNav } from "./nav";

const columnHeading = "mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-on-dark";
const footerLink = "inline-flex min-h-8 items-center underline-offset-4 hover:text-brand-on-dark hover:underline";

export function SiteFooter({ onStartProject }: { onStartProject: () => void }) { return (
      <footer id="contact" className="bg-ink px-5 pb-8 pt-24 text-snow sm:px-8 lg:px-14 lg:pt-32">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-on-dark">Have a project in mind?</p>
        <Button variant="site" size="site" onClick={onStartProject} className="group flex h-auto w-full items-end justify-between whitespace-normal rounded-none bg-transparent text-left text-snow border-b border-snow/25 pb-8">
          <span className="text-[clamp(3rem,8vw,8rem)] font-semibold leading-none tracking-[-0.065em]">Let’s make it move.</span>
          <span className="mb-2 hidden size-16 items-center justify-center rounded-full bg-brand motion-safe:transition-transform motion-safe:group-hover:rotate-[-15deg] sm:flex">
            <Arrow />
          </span>
        </Button>
        <div className="mt-12 grid gap-12 border-b border-snow/20 pb-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          <nav aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading" className={columnHeading}>Services</h2>
            <ul className="space-y-3 text-sm">
              {allServices.map((service) => <li key={service.number}><Link to="/services" hash={`service-${service.number}`} className={footerLink}>{service.title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-labelledby="footer-company-heading">
            <h2 id="footer-company-heading" className={columnHeading}>Company</h2>
            <ul className="space-y-3 text-sm">
              {companyNav.map(({ to, name }) => <li key={to}><Link to={to} className={footerLink}>{name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className={columnHeading}>Contact</h2>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center break-all text-lg underline decoration-brand underline-offset-4">{CONTACT_EMAIL}</a>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-snow/80">Nationwide / Remote</p>
            <Button variant="site" size="site" type="button" onClick={onStartProject} className="mt-6 min-h-11 gap-3 rounded-full bg-brand px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-snow">Start a project <Arrow /></Button>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-5 text-xs font-semibold uppercase tracking-[0.14em] text-snow/80 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-snow">
            <Wordmark />
          </div>
          <span>Nationwide group</span>
          <span>© {new Date().getFullYear()} MOD 12</span>
        </div>
      </footer>
); }
