import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BrandLockup, RegionToggle } from "@/components/BrandLockup";
import { useMarketRegion } from "@/lib/region";
import { routeTree } from "@/routeTree.gen";

function RegionProbe() {
  const [region, setRegion] = useMarketRegion();
  return (
    <div>
      <span data-testid="active-region">{region}</span>
      <BrandLockup region={region} wordmarkSrc="/images/oru-box-wordmark.webp" />
      <RegionToggle region={region} onChange={setRegion} />
    </div>
  );
}

describe("Market region detection & brand switching", () => {
  const originalLocation = window.location;
  const originalDateTimeFormat = Intl.DateTimeFormat;
  const originalLanguage = navigator.language;

  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: originalLocation,
    });
    Intl.DateTimeFormat = originalDateTimeFormat;
    Object.defineProperty(navigator, "language", {
      configurable: true,
      value: originalLanguage,
    });
  });

  it("detects India from Asia/Kolkata timezone and renders unified ONEBOX", async () => {
    Intl.DateTimeFormat = vi.fn(() => ({
      resolvedOptions: () => ({ timeZone: "Asia/Kolkata" }),
    })) as unknown as typeof Intl.DateTimeFormat;

    render(<RegionProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("active-region").textContent).toBe("in");
    });
    expect(screen.getByAltText("one box").getAttribute("src")).toBe("/images/one-box-wordmark.webp");
  });

  it("detects International from Dubai timezone and renders ONEBOX", async () => {
    Intl.DateTimeFormat = vi.fn(() => ({
      resolvedOptions: () => ({ timeZone: "Asia/Dubai" }),
    })) as unknown as typeof Intl.DateTimeFormat;
    Object.defineProperty(navigator, "language", { configurable: true, value: "en-US" });

    render(<RegionProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("active-region").textContent).toBe("global");
    });
    expect(screen.getByAltText("one box").getAttribute("src")).toBe("/images/one-box-wordmark.webp");
  });

  it("falls back safely without throwing if Intl.DateTimeFormat fails", async () => {
    Intl.DateTimeFormat = vi.fn(() => {
      throw new Error("Intl unavailable");
    }) as unknown as typeof Intl.DateTimeFormat;
    Object.defineProperty(navigator, "language", { configurable: true, value: "en-IN" });

    render(<RegionProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("active-region").textContent).toBe("in");
    });
  });

  it("supports URL ?region=global override and manual RegionToggle switching", async () => {
    window.history.replaceState({}, "", "/?region=global");

    render(<RegionProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("active-region").textContent).toBe("global");
    });

    fireEvent.click(screen.getByRole("button", { name: "IN" }));
    expect(screen.getByTestId("active-region").textContent).toBe("in");
    expect(window.localStorage.getItem("buildicy_market_region")).toBe("in");
    expect(screen.getByAltText("one box").getAttribute("src")).toBe("/images/one-box-wordmark.webp");

    fireEvent.click(screen.getByRole("button", { name: "GLOBAL" }));
    expect(screen.getByTestId("active-region").textContent).toBe("global");
    expect(window.localStorage.getItem("buildicy_market_region")).toBe("global");
    expect(screen.getByAltText("one box").getAttribute("src")).toBe("/images/one-box-wordmark.webp");
  });

  it("keeps Christmas ONEBOX wordmark consistent across regions", () => {
    const { rerender } = render(
      <BrandLockup region="in" wordmarkSrc="/images/oru-box-wordmark-xmas.webp" />,
    );
    expect(screen.getByAltText("one box").getAttribute("src")).toBe("/images/one-box-wordmark-xmas.webp");

    rerender(<BrandLockup region="global" wordmarkSrc="/images/oru-box-wordmark-xmas.webp" />);
    expect(screen.getByAltText("one box").getAttribute("src")).toBe("/images/one-box-wordmark-xmas.webp");
  });

  it("matches /, /packages, and /admin routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/", "/packages", "/admin"]) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });
});
