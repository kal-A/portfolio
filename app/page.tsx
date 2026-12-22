import Link from "next/link";
import { caseStudies } from "@/lib/content/case-studies";
import Reveal from "@/components/Reveal";
import Hero from "@/components/Hero";
import Container from "@/components/layout/Container";
import ProjectIndexItem, { ProjectIndexItemPrimitive } from "@/components/ui/ProjectIndexItem";
import AdditionalExperience from "@/components/AdditionalExperience";
import ContactCTA from "@/components/ContactCTA";

/**
 * Homepage order, decision of record 2026-12-22: work experience first, then
 * projects, so the page opens on jobs held rather than self-directed work.
 * Aimed at product design roles with a longer-term PM goal.
 *
 *   Work experience
 *   1. ForceN: strongest and most recent role. Systems and ops ownership.
 *   2. Greenhouse: the only shipped visual-craft evidence.
 *   3. PathPeer: design, build and product analytics, with a real product
 *      screen and reported results. Closest role to the PM goal.
 *   Informatica and Hera Fertility follow in AdditionalExperience, directly below,
 *   so all five roles sit together.
 *
 *   Projects
 *   1. RoomEase: the only measured UX outcome (50% -> 88% usability).
 *   2. Clean-Ops: customer discovery to working product. Leads with what the
 *      owner's feedback changed, not the scheduling benchmark.
 *   3. Chronicle: AI competency. The only independent AI/systems build.
 *
 * Each row's `primitive` and evidence prop follow ProjectIndexItem's doc
 * comment: composition matches the kind of evidence each entry has. This
 * order also alternates the image side within each group.
 */
type FeaturedRow = { slug: string; primitive: ProjectIndexItemPrimitive };

const experienceRows: FeaturedRow[] = [
  { slug: "forcen", primitive: "narrative" },
  { slug: "greenhouse", primitive: "artifact" },
  { slug: "pathpeer", primitive: "narrative" },
];

const projectRows: FeaturedRow[] = [
  { slug: "roomease", primitive: "balanced" },
  { slug: "clean-ops", primitive: "artifact" },
  { slug: "chronicle", primitive: "narrative" },
];

function yearOf(timeframe: string) {
  const matches = timeframe.match(/\d{4}/g);
  return matches ? matches[matches.length - 1] : timeframe;
}

/** Evidence shown under a homepage row. Entries without any let the image carry it. */
function FeaturedRows({ rows, showCompany = false }: { rows: FeaturedRow[]; showCompany?: boolean }) {
  return (
    <div className="mt-8 flex flex-col">
      {rows.map(({ slug, primitive }, i) => {
        const cs = caseStudies.find((c) => c.slug === slug);
        if (!cs) return null;
        // RoomEase (balanced): one headline stat carries the persuasion.
        const stat = cs.slug === "roomease" ? cs.metrics[0] : undefined;
        // Narrative rows: quiet supporting facts. Coordination scale for
        // ForceN, reported results for PathPeer, build depth for Chronicle. Greenhouse (artifact) gets neither; its shipped
        // creative is the evidence.
        const facts =
          cs.slug === "forcen" || cs.slug === "pathpeer"
            ? cs.metrics
            : cs.slug === "clean-ops"
              ? [
                  { value: "3–4 days", label: "to a first usable MVP (approx.)" },
                  { value: "2 jobs, 1 shift", label: "possible after the owner corrected a rule I had misread" },
                ]
            : cs.slug === "chronicle"
              ? cs.metrics.filter((m) => m.label.includes("pipeline") || m.label.includes("tests"))
              : undefined;

        return (
          <Reveal key={cs.slug} delay={i * 90}>
            <ProjectIndexItem
              number={String(i + 1).padStart(2, "0")}
              title={cs.title}
              description={cs.oneLiner}
              meta={`${showCompany ? `${cs.company} · ` : ""}${cs.role} · ${yearOf(cs.timeframe)}`}
              href={`/work/${cs.slug}`}
              variant="selected"
              image={cs.heroMedia}
              primitive={primitive}
              stat={stat}
              facts={facts}
            />
          </Reveal>
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Content plane: opaque and stacked above the hero so, as the hero
          recedes on scroll (HeroReveal), this whole block slides up and over
          it instead of hard-cutting. Its own background prevents the receding
          hero from showing through the transparent sections. */}
      <div className="relative z-10" style={{ background: "var(--color-bg)" }}>
      {/* Work experience, then projects: editorial index, not an equal-card grid.
          06-component-system.md's "Project index item", selected variant,
          composed via ProjectIndexItem's narrative/balanced/artifact
          primitive system (see comment above and on the component itself). */}
      <Container variant="standard" className="pt-[var(--space-7)] pb-[var(--space-7)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <Reveal>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h1)",
                lineHeight: "var(--leading-h1)",
                color: "var(--color-text)",
              }}
            >
              Work experience
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-md transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
              style={{
                fontSize: "var(--text-label)",
                letterSpacing: "var(--tracking-label)",
                textTransform: "uppercase",
                color: "var(--color-text-subtle)",
              }}
            >
              <span className="transition-colors duration-300 group-hover:text-[color:var(--color-text)]">
                All work
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                style={{ color: "var(--color-accent)" }}
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
        </div>
        <FeaturedRows rows={experienceRows} showCompany />
      </Container>

      {/* Additional experience: quiet, compact, deliberately not a second
          set of full rows. See AdditionalExperience.tsx's doc comment. */}
      <Container variant="standard" className="pt-[var(--space-7)] pb-[var(--space-8)]">
        <Reveal>
          <p
            style={{
              fontSize: "var(--text-label)",
              letterSpacing: "var(--tracking-label)",
              textTransform: "uppercase",
              color: "var(--color-text-subtle)",
            }}
          >
            Additional experience
          </p>
        </Reveal>
        <div className="mt-6">
          <AdditionalExperience />
        </div>
      </Container>

      <Container variant="standard" className="pt-[var(--space-7)] pb-[var(--space-8)]">
        <Reveal>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h1)",
              lineHeight: "var(--leading-h1)",
              color: "var(--color-text)",
            }}
          >
            Projects
          </h2>
        </Reveal>
        <FeaturedRows rows={projectRows} />
      </Container>

      {/* Closing contact CTA: the shared ContactCTA used sitewide (replaces
          this page's former one-off "Let's connect" block and the standalone
          /contact route). */}
      <Reveal>
        <ContactCTA />
      </Reveal>
      </div>
    </div>
  );
}
