import { describe, expect, it } from "vitest";
import { services } from "@/data/services";
import { serviceExtras } from "@/data/serviceExtras";

describe("tjänstesidornas SEO-data", () => {
  it("täcker alla åtta tjänster utan adresser som saknar tjänst", () => {
    expect(services).toHaveLength(8);
    expect(Object.keys(serviceExtras).sort()).toEqual(services.map((service) => service.slug).sort());
  });

  it("kopplar varje relaterad tjänst till en annan befintlig tjänstesida", () => {
    const slugs = new Set(services.map((service) => service.slug));
    for (const [slug, extra] of Object.entries(serviceExtras)) {
      expect(extra.related.length).toBeGreaterThan(0);
      for (const related of extra.related) {
        expect(slugs.has(related)).toBe(true);
        expect(related).not.toBe(slug);
      }
    }
  });
});