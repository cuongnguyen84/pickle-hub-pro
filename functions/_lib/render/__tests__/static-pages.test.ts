import { describe, expect, it } from "vitest";
import { renderAdvertise, render404 } from "../static-pages";

const SITE = "https://www.thepicklehub.net";

describe("static bot pages", () => {
  it("renders the Vietnamese advertise route as an indexable bilingual page", async () => {
    const response = renderAdvertise(SITE, "/vi/advertise", "vi");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain(`<link rel="canonical" href="${SITE}/vi/advertise"/>`);
    expect(html).toContain(`hreflang="en" href="${SITE}/advertise"`);
    expect(html).toContain(`hreflang="vi" href="${SITE}/vi/advertise"`);
    expect(html).toContain("Hợp tác cùng chúng tôi");
  });

  it("does not link Vietnamese 404 pages through the redirecting /vi/ alias", async () => {
    const response = render404("/vi/missing", SITE);
    const html = await response.text();

    expect(response.status).toBe(404);
    expect(html).toContain(`href="${SITE}/vi"`);
    expect(html).not.toContain(`href="${SITE}/vi/"`);
    expect(html).not.toContain(`${SITE}/llms.txt`);
    expect(html).not.toContain(`${SITE}/sitemap.xml`);
  });

  it("negotiates an agent-friendly markdown 404 without changing its status", async () => {
    const response = render404("/missing", SITE, "text/markdown");
    const markdown = await response.text();

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    expect(response.headers.get("vary")).toBe("Accept");
    expect(markdown).toContain("# 404 — Page not found");
    expect(markdown).toContain(`${SITE}/openapi.json`);
  });

  it("renders the English 404 page with same-origin links and tagline", async () => {
    const response = render404("/missing", SITE);
    const html = await response.text();

    expect(response.status).toBe(404);
    expect(html).toContain(`href="${SITE}/players"`);
    expect(html).toContain(`href="${SITE}/live"`);
    expect(html).toContain(`href="${SITE}/news"`);
    expect(html).toContain(`href="${SITE}/tournaments"`);
    expect(html).toContain(
      "Tournaments, livestreams, news and community for pickleball in Vietnam and Asia."
    );
  });

  it("renders the Vietnamese 404 page with same-origin localized links and label", async () => {
    const response = render404("/vi/missing", SITE);
    const html = await response.text();

    expect(html).toContain(`href="${SITE}/vi/van-dong-vien"`);
    expect(html).toContain(`href="${SITE}/vi/live"`);
    expect(html).toContain(`href="${SITE}/vi/news"`);
    expect(html).toContain(`href="${SITE}/vi/tournaments"`);
    expect(html).toContain("Vận động viên");
  });
});
