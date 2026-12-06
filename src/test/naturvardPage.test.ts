import { describe, expect, it } from "vitest";
import { naturvardPage } from "@/data/naturvardPage";
import { services } from "@/data/services";

describe("naturvårdssidans tjänstelänkar", () => {
  it("länkar varje tjänsteområde till motsvarande befintliga tjänst", () => {
    const expectedSlugs = [
      "naturvardesinventering", "fagelinventeringar", "artinventeringar",
      "nyckelbiotoper", "hansynsforslag", "mkb-exploateringsunderlag",
      "strategisk-radgivning", "utbildningar",
    ];
    expect(naturvardPage.sections.map((section) => section.slug)).toEqual(expectedSlugs);
    for (const slug of expectedSlugs) {
      expect(services.some((service) => service.slug === slug)).toBe(true);
    }
  });
});