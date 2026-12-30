import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  OruboxDifferentiationSection,
  OruboxReportingSection,
  OruboxSystemConnector,
} from "@/components/OruboxSections";
import {
  ORUBOX_FAQS,
  ORUBOX_PACKAGES,
  ORUBOX_PRIORITY_INDUSTRIES,
  buildWhatsAppUrl,
} from "@/lib/orubox-data";

describe("ORU BOX India streamlined positioning", () => {
  afterEach(() => {
    cleanup();
  });

  it("preserves exact ORU BOX package pricing for /packages and marks Growth recommended", () => {
    expect(ORUBOX_PACKAGES).toHaveLength(3);

    const [starter, growth, pro] = ORUBOX_PACKAGES;
    expect(starter).toBeDefined();
    expect(growth).toBeDefined();
    expect(pro).toBeDefined();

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

  it("keeps priority industries as concise keywords including Custom Businesses and omits open INR prices from FAQs", () => {
    expect(ORUBOX_PRIORITY_INDUSTRIES).toContain("Restaurants & Cafes");
    expect(ORUBOX_PRIORITY_INDUSTRIES).toContain("Real Estate");
    expect(ORUBOX_PRIORITY_INDUSTRIES).toContain("Custom Businesses");
    expect(ORUBOX_FAQS).toHaveLength(10);
    for (const faq of ORUBOX_FAQS) {
      expect(faq.a).not.toMatch(/₹/);
    }
  });

  it("renders minimal visual workflow, tabular differentiation, and compact reporting strip", () => {
    render(
      <>
        <OruboxSystemConnector />
        <OruboxDifferentiationSection />
        <OruboxReportingSection />
      </>,
    );

    expect(screen.getByText("Foundation")).toBeTruthy();
    expect(screen.getByText("Presence")).toBeTruthy();
    expect(screen.getByText("Conversion")).toBeTruthy();
    expect(screen.getByText("Growth")).toBeTruthy();
    expect(screen.getByRole("table")).toBeTruthy();
    expect(screen.getByText(/NOT FIVE VENDORS/i)).toBeTruthy();
    expect(screen.getByText("Website Visitors")).toBeTruthy();
    expect(screen.getByText("WhatsApp Clicks")).toBeTruthy();
  });

  it("encodes WhatsApp URLs cleanly", () => {
    expect(buildWhatsAppUrl("Hello & Welcome")).toBe(
      "https://wa.me/919150890205?text=Hello%20%26%20Welcome",
    );
  });
});
