import type { ReactNode } from "react";
import { projectStartingPrice } from "@/lib/project-offer";

export type ProcessGraphicKind = "inquiry" | "scoping" | "build" | "collaboration" | "performance" | "ownership";

/** Inline, decorative diagrams reserve their space before any assets load. */
export function ProcessGraphic({ kind, className }: { kind: ProcessGraphicKind; className: string }) {
  const diagrams: Record<ProcessGraphicKind, ReactNode> = {
    inquiry: <>
      <g className="fill-cream stroke-ink"><rect x="142" y="36" width="176" height="96" rx="6" /><path d="m142 43 88 58 88-58" fill="none" /></g>
      <g className="stroke-brand" fill="none"><path d="M96 80h28m-19-20h19m-19 40h19M282 127h66m-17-17 17 17-17 17" /></g>
    </>,
    scoping: <>
      <g className="fill-cream stroke-ink"><path d="M116 40h144v72h-84l-25 20v-20h-35z" /><path d="M282 66h62v74h-24v18l-24-18h-70v-12" fill="none" /></g>
      <g className="stroke-brand" fill="none"><path d="M142 65h87m-87 22h60M284 92h34m-34 21h22" /></g>
    </>,
    build: <>
      <g className="fill-cream stroke-ink"><rect x="104" y="34" width="252" height="114" rx="6" /><path d="M104 58h252M200 58v90" fill="none" /></g>
      <g className="fill-brand"><circle cx="120" cy="46" r="3" /><rect x="122" y="76" width="60" height="10" /><rect x="122" y="96" width="26" height="34" /></g>
      <g className="stroke-brand" fill="none"><path d="m254 80-20 20 20 20m42-40 20 20-20 20m-15-44-14 48" /></g>
    </>,
    collaboration: <>
      <g className="stroke-ink" fill="none"><circle cx="142" cy="70" r="18" /><path d="M108 132v-13a34 34 0 0 1 68 0" /><circle cx="318" cy="70" r="18" /><path d="M284 132v-13a34 34 0 0 1 68 0" /></g>
      <g className="stroke-brand" fill="none"><path d="M199 77h62m-14-14 14 14-14 14M261 108h-62m14-14-14 14 14 14" /></g>
    </>,
    performance: <>
      <g className="stroke-ink" fill="none"><path d="M136 140a94 94 0 1 1 188 0M151 94l14 8m18-42 8 14m39-25v16m47-5-8 14m40 20-14 8" /></g>
      <g className="stroke-brand" fill="none"><path d="m230 132 56-45M176 146h108" /></g><circle cx="230" cy="132" r="7" className="fill-brand" />
    </>,
    ownership: <>
      <g className="fill-cream stroke-ink"><path d="M122 62V44h73l17 18h126v82H122z" /><path d="M122 62h216" fill="none" /></g>
      <g className="stroke-brand" fill="none"><circle cx="221" cy="102" r="14" /><path d="M235 102h51m-13 0v13m-13-13v9" /></g>
    </>,
  };
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 460 176" className={`bg-paper ${className}`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{diagrams[kind]}</svg>;
}

/** Article-specific posters, keyed by the article rather than its position. */
export function InsightGraphic({ slug, className = "h-44 w-full" }: { slug: string; className?: string }) {
  let graphic: ReactNode;
  switch (slug) {
    case "what-a-15k-website-includes":
      graphic = <>
        <path d="M30 28h46M30 28v46M430 148h-46M430 148v-46" className="stroke-brand" strokeWidth="3" fill="none" />
        <text x="230" y="110" textAnchor="middle" fontSize="90" fontWeight="700" className="fill-ink">${projectStartingPrice / 1000}k</text>
        <text x="230" y="145" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-ink">PROJECTS START HERE</text>
      </>;
      break;
    case "what-sets-the-timeline":
      graphic = <>
        <text x="230" y="87" textAnchor="middle" fontSize="76" fontWeight="700" className="fill-cream">1–3</text>
        <text x="230" y="114" textAnchor="middle" fontSize="16" fontWeight="600" className="fill-cream">MONTHS</text>
        <path d="M88 142h284" className="stroke-brand" strokeWidth="2" />
        {[88, 230, 372].map((x) => <circle key={x} cx={x} cy="142" r="5" className="fill-brand" />)}
      </>;
      break;
    default:
      graphic = <>
        <text x="44" y="84" fontSize="65" fontWeight="700" className="fill-ink">100%</text>
        <text x="44" y="141" fontSize="57" fontWeight="700" className="fill-ink">yours.</text>
        <g className="stroke-brand" strokeWidth="3" fill="none"><circle cx="362" cy="79" r="16" /><path d="M362 95v45m0-12h16m-16-15h12" /></g>
      </>;
  }
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 460 176" className={`${className} font-sans ${slug === "what-sets-the-timeline" ? "bg-ink" : "bg-paper"}`}>{graphic}</svg>;
}