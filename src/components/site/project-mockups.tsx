import type { ReactNode } from "react";

type Device = "desktop" | "mobile";
const serif = "Georgia, 'Times New Roman', serif";

/** Speed-line wordmark for the MOD 12 mockups. */
function Mod12Mark({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform="skewX(-28)" className="fill-brand"><rect x="4" y="0" width="20" height="3" /><rect x="10" y="5.5" width="14" height="3" /><rect x="16" y="11" width="8" height="3" /></g>
      <text x="28" y="13" fontSize="15" fontWeight="700" fontStyle="italic" className="fill-ink">MOD<tspan className="fill-brand"> 12</tspan></text>
    </g>
  );
}
const streaks = [[70, 250, 12, 1], [104, 180, 5, 0.7], [150, 300, 20, 1], [196, 140, 6, 0.55], [232, 260, 10, 0.9], [276, 200, 4, 0.6], [318, 320, 16, 1], [362, 170, 7, 0.75]] as const;

const mod12: Record<Device, ReactNode> = {
  desktop: <>
    <rect width="800" height="500" className="fill-ink" />
    {streaks.map(([y, length, height, opacity]) => <rect key={y} x={800 - length} y={y} width={length} height={height} opacity={opacity} className="fill-brand" />)}
    <rect width="800" height="46" className="fill-paper" />
    <Mod12Mark x={28} y={16} />
    <text y="27" fontSize="9" fontWeight="600" letterSpacing="1.2" className="fill-ink"><tspan x="420">SERVICES</tspan><tspan x="486">WORK</tspan><tspan x="532">PROCESS</tspan><tspan x="596">INSIGHTS</tspan></text>
    <rect x="672" y="12" width="104" height="22" rx="11" className="fill-ink" />
    <text x="724" y="26.5" textAnchor="middle" fontSize="8" fontWeight="600" letterSpacing="1" className="fill-snow">START A PROJECT</text>
    <rect x="40" y="118" width="34" height="1.5" className="fill-brand" />
    <text x="84" y="122" fontSize="8" fontWeight="700" letterSpacing="1.6" className="fill-snow">WEB DESIGN &amp; DEVELOPMENT</text>
    <text fontSize="68" fontWeight="600" letterSpacing="-4" className="fill-snow"><tspan x="38" y="204">Ideas built</tspan><tspan x="66" y="268">at <tspan className="fill-brand-on-dark">full speed.</tspan></tspan></text>
    <text fontSize="12" className="fill-snow" opacity="0.85"><tspan x="40" y="308">Custom websites that turn visitors into customers,</tspan><tspan x="40" y="326">strengthen your brand and grow with your business.</tspan></text>
    <rect x="40" y="350" width="136" height="32" rx="16" className="fill-brand" />
    <text x="108" y="370" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1.2" className="fill-snow">START A PROJECT →</text>
    <text x="194" y="370" fontSize="9" fontWeight="700" letterSpacing="1.2" className="fill-snow">REQUEST AN INTRO CALL →</text>
    <rect y="430" width="800" height="70" className="fill-paper" />
    <text x="40" y="456" fontSize="8" fontWeight="700" letterSpacing="1.6" className="fill-brand-text">SELECTED WORK</text>
    <text x="40" y="480" fontSize="18" fontWeight="600" letterSpacing="-0.8" className="fill-ink">Projects and concepts.</text>
    <text x="760" y="472" textAnchor="end" fontSize="8" fontWeight="700" letterSpacing="1.2" className="fill-ink">ALL WORK →</text>
  </>,
  mobile: <>
    <rect width="180" height="380" className="fill-ink" />
    {[[96, 70, 6], [130, 110, 12], [168, 50, 4], [206, 90, 8]].map(([y = 0, length = 0, height = 0]) => <rect key={y} x={180 - length} y={y} width={length} height={height} opacity="0.5" className="fill-brand" />)}
    <rect width="180" height="34" className="fill-paper" />
    <Mod12Mark x={10} y={12} scale={0.7} />
    <circle cx="162" cy="17" r="9" className="fill-ink" /><path d="M157 15h10M157 19h10" className="stroke-snow" strokeWidth="1.2" />
    <text fontSize="30" fontWeight="600" letterSpacing="-1.8" className="fill-snow"><tspan x="12" y="210">Ideas built</tspan><tspan x="12" y="240">at <tspan className="fill-brand-on-dark">full speed.</tspan></tspan></text>
    <text fontSize="7.5" className="fill-snow" opacity="0.85"><tspan x="12" y="262">Custom websites that turn visitors</tspan><tspan x="12" y="273">into customers.</tspan></text>
    <rect x="12" y="290" width="104" height="26" rx="13" className="fill-brand" />
    <text x="64" y="306.5" textAnchor="middle" fontSize="7" fontWeight="600" letterSpacing="0.9" className="fill-snow">START A PROJECT →</text>
    <circle cx="15" cy="340" r="2.5" className="fill-brand" />
    <text x="23" y="342.5" fontSize="6" fontWeight="700" letterSpacing="0.9" className="fill-snow">NOW BOOKING NEW PROJECTS</text>
  </>,
};

function TaxMark({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 16V9a9 9 0 0 1 18 0v7M-4 16h26" fill="none" strokeWidth="2.2" strokeLinecap="round" className="stroke-tax-deep" />
      <text x="29" y="15" fontSize="16" fontWeight="700" fontFamily={serif} className="fill-tax-deep">Puente Tax</text>
    </g>
  );
}
function Check({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return <g transform={`translate(${x} ${y})`}><circle r={r} className="fill-tax-mint" /><path d={`M${-r * 0.4} 0l${r * 0.3} ${r * 0.3} ${r * 0.5}-${r * 0.6}`} fill="none" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" className="stroke-tax-deep" /></g>;
}
const bring = [["Photo ID", "Identificación con foto"], ["Last year's return", "Declaración del año pasado"], ["Income forms", "Formularios de ingresos"], ["Bank details for your refund", "Datos bancarios"]] as const;
const taxServices = [["Individuals", "Personas"], ["Small business", "Negocios pequeños"], ["Letters & notices", "Cartas y avisos"]] as const;

const tax: Record<Device, ReactNode> = {
  desktop: <>
    <rect width="800" height="500" className="fill-tax-sand" />
    <TaxMark x={40} y={18} />
    <text y="33" fontSize="10" fontWeight="500" className="fill-tax-deep"><tspan x="330">Services</tspan><tspan x="394">What to bring</tspan><tspan x="484">About</tspan></text>
    <rect x="548" y="19" width="84" height="22" rx="11" fill="none" strokeWidth="1.2" className="stroke-tax-deep" />
    <rect x="550" y="21" width="40" height="18" rx="9" className="fill-tax-deep" />
    <text y="33.5" fontSize="9" fontWeight="700" textAnchor="middle"><tspan x="570" className="fill-tax-sand">EN</tspan><tspan x="611" className="fill-tax-deep">ES</tspan></text>
    <rect x="646" y="17" width="124" height="26" rx="5" className="fill-tax-gold" />
    <text x="708" y="34" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-tax-deep">Book a consultation</text>
    <path d="M40 58h720" strokeWidth="1" opacity="0.2" className="stroke-tax-deep" />
    <text x="40" y="112" fontSize="9" fontWeight="700" letterSpacing="1.6" className="fill-tax-deep" opacity="0.75">TAX PREPARATION · EN ESPAÑOL TAMBIÉN</text>
    <text fontSize="46" fontFamily={serif} className="fill-tax-deep"><tspan x="38" y="170">Taxes, explained</tspan><tspan x="38" y="222" fontStyle="italic">in your language.</tspan></text>
    <text fontSize="13" className="fill-tax-deep" opacity="0.85"><tspan x="40" y="258">Clear answers in English or Spanish, and a short</tspan><tspan x="40" y="277">list of what to bring before you sit down with us.</tspan></text>
    <rect x="40" y="302" width="150" height="34" rx="5" className="fill-tax-deep" />
    <text x="115" y="323.5" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-tax-sand">Book a consultation</text>
    <text x="210" y="323.5" fontSize="11" fontWeight="700" textDecoration="underline" className="fill-tax-deep">Ver en español →</text>
    <rect x="470" y="96" width="290" height="250" rx="12" className="fill-snow" />
    <text x="492" y="130" fontSize="15" fontWeight="700" fontFamily={serif} className="fill-tax-deep">What to bring</text>
    <text x="738" y="130" textAnchor="end" fontSize="10" fontStyle="italic" fontFamily={serif} className="fill-tax-deep" opacity="0.7">Qué traer</text>
    {bring.map(([en, es], i) => <g key={en}>
      <path d={`M492 ${146 + i * 48}h246`} strokeWidth="1" opacity="0.15" className="stroke-tax-deep" />
      <Check x={502} y={170 + i * 48} />
      <text x="520" y={168 + i * 48} fontSize="11" fontWeight="600" className="fill-tax-deep">{en}</text>
      <text x="520" y={182 + i * 48} fontSize="9" className="fill-tax-deep" opacity="0.7">{es}</text>
    </g>)}
    {taxServices.map(([en, es], i) => <g key={en} transform={`translate(${40 + i * 245} 380)`}>
      <rect width="230" height="90" rx="10" className={i === 0 ? "fill-tax-deep" : "fill-tax-mint"} />
      <text x="20" y="38" fontSize="17" fontFamily={serif} className={i === 0 ? "fill-tax-sand" : "fill-tax-deep"}>{en}</text>
      <text x="20" y="60" fontSize="10" className={i === 0 ? "fill-tax-sand" : "fill-tax-deep"} opacity="0.8">{es}</text>
      <text x="210" y="62" textAnchor="end" fontSize="14" className={i === 0 ? "fill-tax-gold" : "fill-tax-deep"}>→</text>
    </g>)}
  </>,
  mobile: <>
    <rect width="180" height="380" className="fill-tax-sand" />
    <TaxMark x={12} y={12} size={0.62} />
    <rect x="124" y="10" width="46" height="16" rx="8" fill="none" strokeWidth="1" className="stroke-tax-deep" />
    <rect x="147" y="11.5" width="21.5" height="13" rx="6.5" className="fill-tax-deep" />
    <text y="21" fontSize="6.5" fontWeight="700" textAnchor="middle"><tspan x="136" className="fill-tax-deep">EN</tspan><tspan x="158" className="fill-tax-sand">ES</tspan></text>
    <text fontSize="23" fontFamily={serif} className="fill-tax-deep"><tspan x="12" y="70">Impuestos,</tspan><tspan x="12" y="96">explicados</tspan><tspan x="12" y="122" fontStyle="italic">en su idioma.</tspan></text>
    <rect x="12" y="138" width="156" height="28" rx="5" className="fill-tax-deep" />
    <text x="90" y="155.5" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-tax-sand">Reservar una consulta</text>
    <rect x="12" y="180" width="156" height="118" rx="8" className="fill-snow" />
    <text x="24" y="201" fontSize="10" fontWeight="700" fontFamily={serif} className="fill-tax-deep">Qué traer</text>
    {bring.slice(0, 3).map(([, es], i) => <g key={es}>
      <path d={`M24 ${210 + i * 28}h132`} strokeWidth="0.8" opacity="0.15" className="stroke-tax-deep" />
      <Check x={30} y={224 + i * 28} r={5.5} />
      <text x="42" y={226.5 + i * 28} fontSize="7.5" fontWeight="600" className="fill-tax-deep">{es}</text>
    </g>)}
    {taxServices.slice(0, 2).map(([, es], i) => <g key={es} transform={`translate(12 ${310 + i * 34})`}>
      <rect width="156" height="28" rx="6" className={i === 0 ? "fill-tax-gold" : "fill-tax-mint"} />
      <text x="12" y="18" fontSize="9" fontFamily={serif} className="fill-tax-deep">{es}</text>
      <text x="144" y="18" textAnchor="end" fontSize="9" className="fill-tax-deep">→</text>
    </g>)}
  </>,
};

const week = [["MON", "06:00", "Strength"], ["TUE", "07:15", "Conditioning"], ["WED", "06:00", "Strength"], ["THU", "18:30", "Mobility"], ["FRI", "17:45", "Conditioning"]] as const;
/** An abstract loaded barbell: the only picture in the fitness concept. */
function Barbell({ x, y, w }: { x: number; y: number; w: number }) {
  const plates = [[0.1, 0.5], [0.17, 0.36], [0.83, 0.36], [0.9, 0.5]] as const;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y={-w * 0.012} width={w} height={w * 0.024} className="fill-fit-bone" />
      {plates.map(([at, height]) => <rect key={at} x={w * at - w * 0.022} y={-w * height * 0.5} width={w * 0.044} height={w * height} rx={w * 0.01} className={height > 0.4 ? "fill-fit-lime" : "fill-fit-bone"} />)}
    </g>
  );
}

const fitness: Record<Device, ReactNode> = {
  desktop: <>
    <rect width="800" height="500" className="fill-fit-night" />
    <text x="36" y="38" fontSize="20" fontWeight="700" fontStyle="italic" letterSpacing="5" className="fill-fit-bone">KILN</text>
    <text y="36" fontSize="9" fontWeight="600" letterSpacing="1.8" className="fill-fit-bone" opacity="0.75"><tspan x="420">CLASSES</tspan><tspan x="492">COACHES</tspan><tspan x="566">MEMBERSHIP</tspan></text>
    <rect x="662" y="20" width="104" height="26" rx="13" className="fill-fit-lime" />
    <text x="714" y="37" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" className="fill-fit-night">BOOK A TRIAL</text>
    <rect x="500" y="76" width="266" height="214" className="fill-fit-coal" />
    <circle cx="633" cy="183" r="78" fill="none" strokeWidth="1.5" opacity="0.35" className="stroke-fit-bone" />
    <Barbell x={520} y={183} w={226} />
    <text x="514" y="278" fontSize="8" fontWeight="700" letterSpacing="1.6" className="fill-fit-bone" opacity="0.7">SMALL GROUPS · COACHED</text>
    <text fontSize="78" fontWeight="700" fontStyle="italic" letterSpacing="-4" className="fill-fit-bone"><tspan x="30" y="158">TRAIN WITH</tspan><tspan x="30" y="232" className="fill-fit-lime">INTENT.</tspan></text>
    <text fontSize="12" className="fill-fit-bone" opacity="0.8"><tspan x="36" y="266">Coached strength and conditioning in small groups.</tspan><tspan x="36" y="284">Your first session is a trial.</tspan></text>
    <text x="36" y="330" fontSize="9" fontWeight="700" letterSpacing="1.8" className="fill-fit-lime">THIS WEEK</text>
    <path d="M104 327h662" strokeWidth="1" opacity="0.25" className="stroke-fit-bone" />
    {week.map(([day, time, name], i) => <g key={day} transform={`translate(${36 + i * 147} 346)`}>
      <rect width="138" height="118" className={i === 0 ? "fill-fit-bone" : "fill-fit-coal"} />
      <text x="14" y="26" fontSize="9" fontWeight="700" letterSpacing="1.8" className={i === 0 ? "fill-fit-night" : "fill-fit-bone"} opacity="0.75">{day}</text>
      <text x="14" y="68" fontSize="28" fontWeight="700" fontStyle="italic" letterSpacing="-1" className={i === 0 ? "fill-fit-night" : "fill-fit-bone"}>{time}</text>
      <text x="14" y="92" fontSize="10" fontWeight="600" className={i === 0 ? "fill-fit-night" : "fill-fit-bone"}>{name}</text>
      <text x="124" y="104" textAnchor="end" fontSize="12" className={i === 0 ? "fill-fit-night" : "fill-fit-lime"}>→</text>
    </g>)}
  </>,
  mobile: <>
    <rect width="180" height="380" className="fill-fit-night" />
    <text x="12" y="26" fontSize="13" fontWeight="700" fontStyle="italic" letterSpacing="3.5" className="fill-fit-bone">KILN</text>
    <path d="M152 18h16M152 24h16" strokeWidth="1.5" className="stroke-fit-bone" />
    <rect x="12" y="42" width="156" height="72" className="fill-fit-coal" />
    <Barbell x={24} y={78} w={132} />
    <text fontSize="27" fontWeight="700" fontStyle="italic" letterSpacing="-1.4" className="fill-fit-bone"><tspan x="10" y="150">TRAIN WITH</tspan><tspan x="10" y="177" className="fill-fit-lime">INTENT.</tspan></text>
    <text x="12" y="204" fontSize="6.5" fontWeight="700" letterSpacing="1.4" className="fill-fit-lime">THIS WEEK</text>
    {week.slice(0, 3).map(([day, time, name], i) => <g key={day} transform={`translate(12 ${212 + i * 36})`}>
      <rect width="156" height="31" className={i === 0 ? "fill-fit-bone" : "fill-fit-coal"} />
      <text x="10" y="19.5" fontSize="6.5" fontWeight="700" letterSpacing="1.2" className={i === 0 ? "fill-fit-night" : "fill-fit-bone"}>{day}</text>
      <text x="40" y="21.5" fontSize="14" fontWeight="700" fontStyle="italic" className={i === 0 ? "fill-fit-night" : "fill-fit-bone"}>{time}</text>
      <text x="146" y="19.5" textAnchor="end" fontSize="7" fontWeight="600" className={i === 0 ? "fill-fit-night" : "fill-fit-bone"}>{name}</text>
    </g>)}
    <rect y="336" width="180" height="44" className="fill-fit-lime" />
    <text x="90" y="362" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.4" className="fill-fit-night">BOOK A TRIAL SESSION →</text>
  </>,
};

const mockups: Record<string, Record<Device, ReactNode>> = { "mod12-website": mod12, "bilingual-tax-firm": tax, "premium-fitness-brand": fitness };

/** A bespoke page mockup drawn in SVG, so it is sharp at any size and never waits on an image download. */
export function ProjectMockup({ slug, device, label }: { slug: string; device: Device; label: string }) {
  const art = mockups[slug]?.[device];
  if (!art) return null;
  return <svg role="img" aria-label={label} viewBox={device === "desktop" ? "0 0 800 500" : "0 0 180 380"} className="absolute inset-0 h-full w-full font-sans">{art}</svg>;
}
