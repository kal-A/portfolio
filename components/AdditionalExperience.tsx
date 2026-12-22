import Link from "next/link";
import { caseStudies } from "@/lib/content/case-studies";

/**
 * The roles without a full row in the homepage's Work experience list, shown
 * directly beneath it. Deliberately quiet: no numbering, no images, two
 * columns, so it reads as the rest of the list rather than a second one. Full
 * chronology with dates lives on /resume, which this links to.
 */
const additionalSlugs = ["informatica", "hera-fertility"];

export default function AdditionalExperience() {
  const items = additionalSlugs
    .map((slug) => caseStudies.find((cs) => cs.slug === slug))
    .filter((cs): cs is NonNullable<typeof cs> => Boolean(cs));

  return (
    <div>
      <div className="grid gap-x-16 gap-y-8 sm:grid-cols-2">
        {items.map((cs) => (
          <div key={cs.slug}>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h3)",
                color: "var(--color-text)",
              }}
            >
              {cs.company}
            </h3>
            <p style={{ fontSize: "var(--text-small)", color: "var(--color-text-subtle)" }}>{cs.role}</p>
            <p
              className="mt-2"
              style={{ fontSize: "var(--text-body)", lineHeight: "var(--leading-body)", color: "var(--color-text-muted)" }}
            >
              {cs.oneLiner}
            </p>
            <Link
              href={`/work/${cs.slug}`}
              className="inline-block mt-3 underline underline-offset-4 decoration-[var(--color-line-strong)] hover:decoration-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] rounded-sm"
              style={{ fontSize: "var(--text-small)", color: "var(--color-accent)" }}
            >
              Case study →
            </Link>
          </div>
        ))}
      </div>
      <p className="mt-9" style={{ fontSize: "var(--text-small)", color: "var(--color-text-subtle)" }}>
        Full chronology, dates, and education on the{" "}
        <Link
          href="/resume"
          className="underline underline-offset-4 decoration-[var(--color-line-strong)] hover:decoration-[var(--color-text)]"
          style={{ color: "var(--color-accent)" }}
        >
          resume
        </Link>
        .
      </p>
    </div>
  );
}
