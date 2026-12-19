import { describe, expect, it } from 'vitest';
import { allServices, moreServices, services } from '@/lib/services';
import { serviceSchemas } from '@/lib/site';
import { inquirySteps, processSteps, processSchema, projectStartingPrice, projectTrustFacts, pricingFacts, projectFaqs, projectFaqSchema } from '@/lib/project-offer';

describe('Approved project offer', () => {
  it('uses a typical starting price of $15k', () => {
    expect(projectStartingPrice).toBe(15000);
  });
  it('keeps the hero note to availability and reply time, with nationwide once and no price', () => {
    expect(projectTrustFacts.join(' · ')).toBe('Now booking new projects · First reply within 2 working days · Nationwide');
  });
  it('states the $15k minimum, the fixed proposal after scoping and the typical 1–3 months in the pricing block', () => {
    expect(pricingFacts.map((fact) => `${fact.value} ${fact.label}`)).toEqual(['$15k Minimum project', 'Fixed Proposal after scoping', '1–3 Months, typically']);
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