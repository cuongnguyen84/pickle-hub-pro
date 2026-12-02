import { Fragment } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TheLineLayout } from "@/components/layout/TheLineLayout";
import { FAQSchema, HreflangTags, SoftwareApplicationSchema } from "@/components/seo";
import { ROUND_ROBIN_COPY } from "@/content/tools/round-robin-copy";
import { useI18n } from "@/i18n";

/**
 * Bilingual landing page for the round robin generator:
 * /tools/round-robin (EN) and /vi/tools/round-robin (VI).
 * The generator itself is Quick Tables; this page is the
 * format-specific landing the SEO expansion package B (2026-11-29)
 * approved, modeled on the /tools/doubles-elimination subpage pattern.
 * Copy lives in src/content/tools/round-robin-copy.ts and is shared
 * with the bot SSR renderer so the two surfaces cannot drift.
 * Inline [text](/path) markers in the copy render as links.
 */
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      return (
        <Link key={i} to={m[2]} style={{ color: "var(--tl-green)" }}>
          {m[1]}
        </Link>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function RoundRobin() {
  const { language } = useI18n();
  const vi = language === "vi";
  const c = ROUND_ROBIN_COPY[vi ? "vi" : "en"];

  return (
    <TheLineLayout
      title={c.metaTitle}
      description={c.metaDescription}
      active="lab"
      alternatePaths={{ en: "/tools/round-robin", vi: "/vi/tools/round-robin" }}
    >
      <HreflangTags enPath="/tools/round-robin" viPath="/vi/tools/round-robin" />
      <SoftwareApplicationSchema name={c.h1} description={c.metaDescription} />
      <FAQSchema items={c.faq.map(([question, answer]) => ({ question, answer }))} />
      <div className="tl-shell">
        <nav className="tl-breadcrumb">
          <Link to={vi ? "/vi" : "/"}>{vi ? "Trang chủ" : "Home"}</Link>
          <span className="sep">/</span>
          <Link to={vi ? "/vi/tools" : "/tools"}>{vi ? "Công cụ" : "Bracket Lab"}</Link>
          <span className="sep">/</span>
          <span className="current">{vi ? "Tạo lịch vòng tròn pickleball" : "Round Robin Generator"}</span>
        </nav>

        <header className="tl-page-head">
          <div className="kicker">{c.kicker}</div>
          <h1>{c.h1}</h1>
          <p>{c.lead}</p>
          <div style={{ display: "flex", gap: 10, marginTop: 28, flexWrap: "wrap" }}>
            <Button asChild variant="tl-primary">
              <Link to={vi ? "/vi/tools/quick-tables" : "/tools/quick-tables"}>{c.ctaPrimary} →</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to={vi ? "/vi/tools/tao-giai-bang-chat" : "/tools/create-by-chat"}>{c.ctaSecondary}</Link>
            </Button>
          </div>
        </header>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.definitionHeading}</h2>
          </div>
          {c.definition.map((p) => (
            <p key={p.slice(0, 40)}>{renderInline(p)}</p>
          ))}
        </section>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.stepsHeading}</h2>
          </div>
          <ol style={{ display: "grid", gap: 14, paddingLeft: 20 }}>
            {c.steps.map((s, i) => (
              <li key={s.slice(0, 30)} id={`step-${i + 1}`}>
                {renderInline(s)}
              </li>
            ))}
          </ol>
          <p>{renderInline(c.stepsNote)}</p>
        </section>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.formatsHeading}</h2>
          </div>
          {c.formats.map((f) => (
            <div key={f.heading} style={{ marginBottom: 24 }}>
              <h3>{f.heading}</h3>
              {f.paras.map((p) => (
                <p key={p.slice(0, 40)}>{renderInline(p)}</p>
              ))}
            </div>
          ))}
        </section>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.builtForHeading}</h2>
          </div>
          <ul style={{ display: "grid", gap: 8, paddingLeft: 20 }}>
            {c.builtFor.map((b) => (
              <li key={b.slice(0, 40)}>{renderInline(b)}</li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.examplesHeading}</h2>
          </div>
          <p>{renderInline(c.examplesIntro)}</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  {c.examplesHeaders.map((h) => (
                    <th key={h} style={{ border: "1px solid var(--tl-line)", padding: "8px 10px", textAlign: "left" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.examplesRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} style={{ border: "1px solid var(--tl-line)", padding: "8px 10px" }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.examplesNotes.map((p) => (
            <p key={p.slice(0, 40)}>{renderInline(p)}</p>
          ))}
        </section>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.faqHeading}</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {c.faq.map(([q, a]) => (
              <div key={q}>
                <p style={{ fontWeight: 600, marginBottom: 4 }}>{q}</p>
                <p style={{ margin: 0 }}>{renderInline(a)}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 48 }}>
          <div className="tl-sec-head">
            <h2>{c.exploreHeading}</h2>
          </div>
          <ul style={{ display: "grid", gap: 8, paddingLeft: 20 }}>
            {c.explore.map(([text, path]) => (
              <li key={path}>
                <Link to={path} style={{ color: "var(--tl-green)" }}>
                  {text}
                </Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 24 }}>
            <Link to={vi ? "/vi/tools" : "/tools"}>{c.backLabel}</Link>
          </p>
        </section>
      </div>
    </TheLineLayout>
  );
}
