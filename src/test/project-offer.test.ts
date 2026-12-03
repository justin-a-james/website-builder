import { describe, expect, it } from 'vitest';
import { projectStartingPrice, projectTrustFacts, projectFaqs, projectFaqSchema } from '@/lib/project-offer';

describe('Approved project offer', () => {
  it('uses a typical starting price of $15k', () => {
    expect(projectStartingPrice).toBe(15000);
  });
  it('shows the approved facts in the hero trust strip', () => {
    expect(projectTrustFacts.join(' · ')).toBe('Projects start at $15k · First reply within 2 working days · Nationwide / remote');
  });
  it('provides each FAQ answer unchanged to structured data', () => {
    expect(projectFaqSchema['@type']).toBe('FAQPage');
    expect(projectFaqSchema.mainEntity).toHaveLength(6);
    projectFaqs.forEach((faq, index) => {
      expect(projectFaqSchema.mainEntity[index]?.name).toBe(faq.question);
      expect(projectFaqSchema.mainEntity[index]?.acceptedAnswer.text).toBe(faq.answer);
    });
  });
});