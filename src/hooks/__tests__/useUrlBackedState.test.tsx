// @vitest-environment jsdom
// J8 regression: clicking Vietnam must leave ?scope=vietnam in the URL even
// when the format reset navigates in the same turn. react-router 7 drops
// every setSearchParams but the last one unless the writers share a queue.

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { useUrlBackedState } from "../useUrlBackedState";
import { resetUrlSearchQueueForTests } from "../url-search-queue";

afterEach(() => {
  cleanup();
  resetUrlSearchQueueForTests();
});

function SearchProbe() {
  const location = useLocation();
  return <div data-testid="loc">{location.search}</div>;
}

function RankingsScopeProbe() {
  const [scope, setScope] = useUrlBackedState<"asia" | "vietnam">({
    param: "scope",
    parse: (raw) => (raw === "asia" || raw === "vietnam" ? raw : null),
    fallback: "vietnam",
  });
  const [format, setFormat] = useUrlBackedState<"mens-doubles" | "doubles">({
    param: "format",
    parse: (raw) => (raw === "mens-doubles" || raw === "doubles" ? raw : null),
    fallback: scope === "vietnam" ? "doubles" : "mens-doubles",
  });

  // Same correction Rankings does on a scope click: vietnam has no
  // mens-doubles, so the format write follows the scope write immediately.
  return (
    <button
      type="button"
      onClick={() => {
        setScope("vietnam");
        if (format !== "doubles") setFormat("doubles");
      }}
    >
      Vietnam
    </button>
  );
}

function DeepLinkProbe() {
  const [scope] = useUrlBackedState<"asia" | "vietnam">({
    param: "scope",
    parse: (raw) => (raw === "asia" || raw === "vietnam" ? raw : null),
    fallback: "vietnam",
  });
  const [, setFormat] = useUrlBackedState<"mens-doubles" | "doubles">({
    param: "format",
    parse: (raw) => (raw === "mens-doubles" || raw === "doubles" ? raw : null),
    fallback: "doubles",
  });
  useEffect(() => {
    if (scope === "vietnam") setFormat("doubles");
  }, [scope, setFormat]);
  return <div>deep link</div>;
}

describe("useUrlBackedState", () => {
  it("writes scope=vietnam when the format correction follows in the same click", async () => {
    render(
      <MemoryRouter initialEntries={["/rankings?scope=asia&format=mens-doubles"]}>
        <SearchProbe />
        <RankingsScopeProbe />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Vietnam" }));

    await waitFor(() => {
      const search = screen.getByTestId("loc").textContent ?? "";
      expect(search).toContain("scope=vietnam");
      expect(search).toContain("format=doubles");
    });
  });

  it("corrects an illegal deep-linked format without dropping the scope", async () => {
    render(
      <MemoryRouter initialEntries={["/rankings?scope=vietnam&format=mens-doubles"]}>
        <SearchProbe />
        <DeepLinkProbe />
      </MemoryRouter>,
    );

    await waitFor(() => {
      const search = screen.getByTestId("loc").textContent ?? "";
      expect(search).toContain("scope=vietnam");
      expect(search).toContain("format=doubles");
    });
  });
});
