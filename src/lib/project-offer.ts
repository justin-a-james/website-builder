export const projectStartingPrice = 15000;
/** Hero note: availability and reply time only, with the one mention of nationwide. The price lives in pricingFacts. */
export const projectTrustFacts = ['Now booking new projects', 'First reply within 2 working days', 'Nationwide'];
export const projectPriceSignal = `Projects typically start at $${projectStartingPrice / 1000}k.`;

/** Homepage pricing block: the minimum, how the price is set, and the usual timeline. */
export const pricingFacts = [
  { value: `$${projectStartingPrice / 1000}k`, label: 'Minimum project', text: 'Projects start here. What yours costs depends on what it needs.' },
  { value: 'Fixed', label: 'Proposal after scoping', text: 'After a scoping call you get one fixed proposal based on what you actually need.' },
  { value: '1–3', label: 'Months, typically', text: 'Most projects take one to three months, depending on scope. Smaller sites can move faster.' },
];

export const inquirySteps = [
  { number: '01', title: 'Inquiry', summary: "Tell us what you're building.", expanded: "You'll hear back within two working days." },
  { number: '02', title: 'Scoping call', summary: 'A direct conversation about goals, scope, budget and timeline.', expanded: 'Then a clear, fixed proposal based on what you actually need.' },
  { number: '03', title: 'Design & build', summary: 'Designed and developed by MOD 12.', expanded: 'Regular check-ins through launch and handover.' },
];

export const projectFaqs = [
  { question: 'How long does a website take?', answer: 'Most projects take one to three months, depending on scope. Faster timelines are possible for smaller sites.' },
  { question: 'What does a project cost?', answer: `${projectPriceSignal} After a scoping call you get a fixed proposal based on what you actually need.` },
  { question: 'Who will I be working with?', answer: 'The MOD 12 group, with members across the country working on web design and development.' },
  { question: 'How many revisions are included?', answer: 'Each project includes structured review rounds at the design and build stages, agreed up front in the proposal.' },
  { question: 'What do you need from me?', answer: 'Your goals, any existing brand assets and content, and timely feedback at each review stage.' },
  { question: 'Do I own the website?', answer: 'Yes. Your code, content and accounts are yours at launch, with no lock-in.' },
];

export const projectFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: projectFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

/** Full detail for the /process page, keyed to the same three steps shown on the homepage. */
const processPoints: string[][] = [
  ["Tell us what you're building through the inquiry form or by email.", 'Share your goals and any timing you have in mind.', "You'll hear back within two working days."],
  ['A direct conversation about goals, scope, budget and timeline.', 'Afterwards you get a clear, fixed proposal based on what you actually need.', 'Review rounds are agreed up front in that proposal.'],
  ['Designed and developed by MOD 12.', 'Structured review rounds at the design stage and the build stage.', 'Regular check-ins through launch and handover.'],
];
export const processSteps = inquirySteps.map((step, index) => ({ ...step, points: processPoints[index] ?? [] }));

export const processTimeline = 'Most projects take one to three months, depending on scope. Faster timelines are possible for smaller sites.';
export const clientNeeds = ['Your goals', 'Any existing brand assets and content', 'Timely feedback at each review stage'];
export const reviewRounds = 'Each project includes structured review rounds at the design and build stages, agreed up front in the proposal.';
export const ownershipHandover = 'Your code, content and accounts are yours at launch, with no lock-in.';

export const processSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How a MOD 12 website project works',
  description: processTimeline,
  step: processSteps.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step.title,
    text: step.points.join(' '),
  })),
};
