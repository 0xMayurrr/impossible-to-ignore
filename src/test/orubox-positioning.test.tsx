import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  OruboxDifferentiationSection,
  OruboxPackageComparison,
  OruboxReportingSection,
  OruboxScopeStrip,
  OruboxSystemConnector,
} from "@/components/OruboxSections";
import {
  ONEBOX_GLOBAL_FAQS,
  ONEBOX_GLOBAL_PACKAGES,
  ORUBOX_FAQS,
  ORUBOX_PACKAGES,
  ORUBOX_PRIORITY_INDUSTRIES,
  buildWhatsAppUrl,
} from "@/lib/orubox-data";

describe("ONEBOX India & Global streamlined positioning", () => {
  afterEach(() => {
    cleanup();
  });

  it("preserves exact India package pricing for /packages and marks Growth recommended", () => {
    expect(ORUBOX_PACKAGES).toHaveLength(3);

    const [starter, growth, pro] = ORUBOX_PACKAGES;
    expect(starter!.positioningName).toBe("Digital Foundation");
    expect(starter!.setupFee).toBe("₹17,999");
    expect(starter!.monthlyFee).toBe("₹8,999");
    expect(starter!.featured).toBe(false);

    expect(growth!.positioningName).toBe("Digital Growth");
    expect(growth!.setupFee).toBe("₹23,999");
    expect(growth!.monthlyFee).toBe("₹11,999");
    expect(growth!.featured).toBe(true);

    expect(pro!.positioningName).toBe("Digital Scale");
    expect(pro!.setupFee).toBe("₹27,999");
    expect(pro!.monthlyFee).toBe("₹13,999");
    expect(pro!.featured).toBe(false);
  });

  it("preserves exact Global package pricing for /packages and marks Growth recommended", () => {
    expect(ONEBOX_GLOBAL_PACKAGES).toHaveLength(3);

    const [starter, growth, pro] = ONEBOX_GLOBAL_PACKAGES;
    expect(starter!.positioningName).toBe("Digital Foundation");
    expect(starter!.setupFee).toBe("$399");
    expect(starter!.monthlyFee).toBe("$149");
    expect(starter!.featured).toBe(false);

    expect(growth!.positioningName).toBe("Digital Growth");
    expect(growth!.setupFee).toBe("$699");
    expect(growth!.monthlyFee).toBe("$199");
    expect(growth!.featured).toBe(true);

    expect(pro!.positioningName).toBe("Digital Scale");
    expect(pro!.setupFee).toBe("$1,999");
    expect(pro!.monthlyFee).toBe("$299");
    expect(pro!.featured).toBe(false);
  });

  it("keeps priority industries as keywords and omits open prices from both IN and GLOBAL FAQs", () => {
    expect(ORUBOX_PRIORITY_INDUSTRIES).toContain("Restaurants & Cafes");
    expect(ORUBOX_PRIORITY_INDUSTRIES).toContain("Real Estate");
    expect(ORUBOX_PRIORITY_INDUSTRIES).toContain("Custom Businesses");
    expect(ORUBOX_FAQS).toHaveLength(10);
    expect(ONEBOX_GLOBAL_FAQS).toHaveLength(10);
    for (const faq of ORUBOX_FAQS) {
      expect(faq.a).not.toMatch(/₹/);
    }
    for (const faq of ONEBOX_GLOBAL_FAQS) {
      expect(faq.a).not.toMatch(/\$/);
    }
  });

  it("renders unified workflow, tabular differentiation, reporting, scope and comparison for Global", () => {
    render(
      <>
        <OruboxSystemConnector />
        <OruboxDifferentiationSection />
        <OruboxReportingSection region="global" />
        <OruboxScopeStrip region="global" />
        <OruboxPackageComparison region="global" />
      </>,
    );

    expect(screen.getByText("Foundation")).toBeTruthy();
    expect(screen.getByText("Presence")).toBeTruthy();
    expect(screen.getByText("Conversion")).toBeTruthy();
    expect(screen.getAllByText("Growth").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/NOT FIVE VENDORS/i)).toBeTruthy();
    expect(screen.getByText("$399")).toBeTruthy();
    expect(screen.getByText("$699")).toBeTruthy();
    expect(screen.getByText("$1,999")).toBeTruthy();
    expect(screen.getAllByText(/client-provided footage/i).length).toBeGreaterThanOrEqual(1);
  });

  it("encodes WhatsApp URLs cleanly", () => {
    expect(buildWhatsAppUrl("Hello & Welcome")).toBe(
      "https://wa.me/919150890205?text=Hello%20%26%20Welcome",
    );
  });
});
