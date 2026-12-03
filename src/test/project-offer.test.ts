import { describe, expect, it } from 'vitest';
import { allServices, moreServices, services } from '@/lib/services';
import { serviceSchemas } from '@/lib/site';
import { inquirySteps, processSteps, processSchema, projectStartingPrice, projectTrustFacts, projectFaqs, projectFaqSchema } from '@/lib/project-offer';

describe('Approved project offer', () => {
  it('uses a typical starting price of $15k', () => {
    expect(projectStartingPrice).toBe(15000);
  });
  it('shows the approved facts in the hero trust strip', () => {
    expect(projectTrustFacts.join(' · ')).toBe('Projects start at $15k · First reply within 2 working days · Nationwide / remote');
  });
  it('expands the same three steps on the process page', () => {
    expect(processSteps.map((step) => step.title)).toEqual(['Inquiry', 'Scoping call', 'Design & build']);
    expect(processSteps.map((step) => step.title)).toEqual(inquirySteps.map((step) => step.title));
    expect(processSteps.every((step) => step.points.length > 0)).toBe(true);
    expect(processSchema.step.map((step) => step.name)).toEqual(processSteps.map((step) => step.title));
  });
  it('lists the same six services on the Services page as the homepage toggle', () => {
    expect(allServices.map((service) => service.title)).toEqual([...services, ...moreServices].map((service) => service.title));
    expect(allServices.map((service) => service.title)).toEqual(['Strategy & direction', 'Design that performs', 'Development', 'SEO & performance', 'Content & CMS', 'Launch & ongoing support']);
    expect(serviceSchemas.map((schema) => schema.name)).toEqual(allServices.map((service) => service.title));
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