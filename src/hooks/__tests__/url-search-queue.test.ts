import { afterEach, describe, expect, it } from "vitest";
import type { SetURLSearchParams } from "react-router-dom";
import {
  enqueueUrlSearchParam,
  resetUrlSearchQueueForTests,
  syncUrlSearchFromRouter,
} from "../url-search-queue";

afterEach(() => {
  resetUrlSearchQueueForTests();
});

function capture(): { flush: SetURLSearchParams; writes: string[] } {
  const writes: string[] = [];
  const flush: SetURLSearchParams = (next) => {
    writes.push(next instanceof URLSearchParams ? next.toString() : String(next));
  };
  return { flush, writes };
}

describe("url search queue", () => {
  it("coalesces scope and format into one write so the later param cannot drop the earlier one", async () => {
    syncUrlSearchFromRouter(new URLSearchParams("scope=asia&format=mens-doubles"));
    const { flush, writes } = capture();

    enqueueUrlSearchParam("scope", "vietnam", flush);
    enqueueUrlSearchParam("format", "doubles", flush);
    await Promise.resolve();

    expect(writes).toEqual(["scope=vietnam&format=doubles"]);
  });

  it("keeps a follow-up write that runs after the flush but before the router commits", async () => {
    syncUrlSearchFromRouter(new URLSearchParams("scope=asia&format=mens-doubles"));
    const { flush, writes } = capture();

    enqueueUrlSearchParam("scope", "vietnam", flush);
    await Promise.resolve();
    // Router still showing the pre-click URL. Reseeding from it would drop scope.
    syncUrlSearchFromRouter(new URLSearchParams("scope=asia&format=mens-doubles"));
    enqueueUrlSearchParam("format", "doubles", flush);
    await Promise.resolve();

    expect(writes).toEqual([
      "scope=vietnam&format=mens-doubles",
      "scope=vietnam&format=doubles",
    ]);
  });

  it("adopts an external URL once the in-flight write has landed", async () => {
    syncUrlSearchFromRouter(new URLSearchParams("scope=asia&format=mens-doubles&page=2"));
    const { flush, writes } = capture();

    enqueueUrlSearchParam("scope", "vietnam", flush);
    await Promise.resolve();
    syncUrlSearchFromRouter(new URLSearchParams("scope=vietnam&format=mens-doubles&page=2"));
    // Something else removed `page` (back button, another control).
    syncUrlSearchFromRouter(new URLSearchParams("scope=vietnam&format=mens-doubles"));
    enqueueUrlSearchParam("format", "doubles", flush);
    await Promise.resolve();

    expect(writes[1]).toBe("scope=vietnam&format=doubles");
  });

  it("clears every cursor key when a status change sets them in the same turn", async () => {
    syncUrlSearchFromRouter(
      new URLSearchParams("status=pending_review&after=2026-01-01&after_id=abc"),
    );
    const { flush, writes } = capture();

    enqueueUrlSearchParam("after", "", flush);
    enqueueUrlSearchParam("after_id", "", flush);
    enqueueUrlSearchParam("status", "approved", flush);
    await Promise.resolve();

    expect(writes).toEqual(["status=approved&after=&after_id="]);
  });
});
