import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useMarketRegion } from "@/lib/region";
import { routeTree } from "@/routeTree.gen";

describe("Location-based brand switching and routing", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("matches /, /packages, and /admin routes cleanly", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/packages").at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.matchRoutes("/admin").at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("respects ?region=in and ?region=global query overrides", () => {
    window.history.replaceState({}, "", "/?region=global");
    const globalHook = renderHook(() => useMarketRegion());
    expect(globalHook.result.current[0]).toBe("global");

    window.history.replaceState({}, "", "/?region=in");
    const indiaHook = renderHook(() => useMarketRegion());
    expect(indiaHook.result.current[0]).toBe("in");
  });

  it("persists manual brand switches in localStorage", () => {
    const { result } = renderHook(() => useMarketRegion());

    act(() => {
      result.current[1]("global");
    });
    expect(result.current[0]).toBe("global");
    expect(window.localStorage.getItem("buildicy_market_region")).toBe("global");

    act(() => {
      result.current[1]("in");
    });
    expect(result.current[0]).toBe("in");
    expect(window.localStorage.getItem("buildicy_market_region")).toBe("in");
  });

  it("falls back safely when Intl timezone lookup throws", () => {
    vi.spyOn(Intl, "DateTimeFormat").mockImplementation(() => {
      throw new Error("Intl unavailable");
    });
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("en-US");

    const { result } = renderHook(() => useMarketRegion());
    expect(result.current[0]).toBe("global");
  });
});
