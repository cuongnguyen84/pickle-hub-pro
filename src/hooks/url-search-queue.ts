import type { SetURLSearchParams } from "react-router-dom";

/**
 * Coalesce search-param writes from every useUrlBackedState instance.
 *
 * react-router 7.7+ hands each setSearchParams callback a fresh
 * URLSearchParams and does not queue updates (remix-run/react-router#14077,
 * the fix for #12784). Two writers in one commit — rankings sets `scope`,
 * then the format reset sets `format` — used to survive only because v6
 * mutated one shared object. The later navigate now wins and drops the
 * earlier param, so a Vietnam click landed on
 * ?scope=asia&format=doubles.
 *
 * Writes in the same turn accumulate on one snapshot and flush once, as a
 * full query string. A follow-up write that lands before the router commits
 * keeps the keys already queued instead of reseeding from the stale URL.
 */

let latest: URLSearchParams | null = null;
let pending: URLSearchParams | null = null;
let scheduled = false;
let generation = 0;
let flusher: SetURLSearchParams | null = null;

function sameParams(a: URLSearchParams, b: URLSearchParams): boolean {
  const keys = new Set([...a.keys(), ...b.keys()]);
  for (const key of keys) {
    const left = a.getAll(key);
    const right = b.getAll(key);
    if (left.length !== right.length || left.some((value, i) => value !== right[i])) {
      return false;
    }
  }
  return true;
}

/** Track the router URL so the next edit starts from what is actually shown. */
export function syncUrlSearchFromRouter(searchParams: URLSearchParams): void {
  if (pending) {
    if (sameParams(searchParams, pending)) {
      pending = null;
      latest = new URLSearchParams(searchParams);
    }
    return;
  }
  latest = new URLSearchParams(searchParams);
}

export function enqueueUrlSearchParam(
  param: string,
  value: string,
  flush: SetURLSearchParams,
): void {
  const next = new URLSearchParams(latest ?? undefined);
  next.set(param, value);
  latest = next;
  pending = next;
  flusher = flush;
  if (scheduled) return;
  scheduled = true;
  const gen = generation;
  queueMicrotask(() => {
    if (gen !== generation) return;
    scheduled = false;
    const snapshot = pending;
    const send = flusher;
    if (!snapshot || !send) return;
    // Copy: later edits must not mutate the params object already handed off.
    send(new URLSearchParams(snapshot), { replace: true });
  });
}

/** Drop in-flight state. Test-only — a leaked queue would cross cases. */
export function resetUrlSearchQueueForTests(): void {
  generation += 1;
  latest = null;
  pending = null;
  scheduled = false;
  flusher = null;
}
