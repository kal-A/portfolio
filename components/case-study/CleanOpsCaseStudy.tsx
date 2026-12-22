import { getCaseStudy } from "@/lib/content/case-studies";
import { caseStudyTheme } from "@/lib/content/theme";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import Stack from "@/components/layout/Stack";
import CaseStudyHero from "@/components/case-study/shell/CaseStudyHero";
import CaseStudyTOC from "@/components/case-study/shell/CaseStudyTOC";
import CaseStudySnapshot from "@/components/case-study/shell/CaseStudySnapshot";
import CaptionedMedia from "@/components/case-study/shell/CaptionedMedia";
import Metric from "@/components/case-study/shell/Metric";
import DecisionBlock from "@/components/case-study/shell/DecisionBlock";
import Action from "@/components/ui/Action";
import Reveal from "@/components/Reveal";

/**
 * Clean-Ops: a short case study for product and AI-enabled engineering roles.
 * Every screenshot is captured from the public demo's synthetic dataset, and
 * every claim traces to the project's own case study and evaluation docs
 * (github.com/kal-A/clean-ops/tree/main/docs/portfolio). Two boundaries to
 * keep when editing: the public Assistant is deterministic (no language
 * model), and "7 of 8" is a synthetic benchmark, never a customer result.
 */
const IMG = "/case-studies/clean-ops";
const WIDE_SIZES = "(min-width: 1024px) 1160px, 96vw";
const HALF_SIZES = "(min-width: 1024px) 640px, 96vw";

const TOC_ITEMS = [
  { href: "#s-glance", label: "At a glance" },
  { href: "#s-problem", label: "The owner's problem" },
  { href: "#s-feedback", label: "What feedback changed" },
  { href: "#s-iterations", label: "Later iterations" },
  { href: "#s-walkthrough", label: "Walkthrough" },
  { href: "#s-decisions", label: "Engineering decisions" },
  { href: "#s-limits", label: "Evidence and limits" },
];

const BAND = {
  base: { background: "var(--color-bg)" },
  tint: { background: "var(--color-surface-1)", borderTop: "1px solid var(--color-line)" },
  bordered: { background: "var(--color-bg)", borderTop: "1px solid var(--color-line)" },
} as const;

const PROSE = { color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" } as const;

/** Bars are placed on the 11:00 to 4:00 window, so 300 minutes is 100%. */
const READINGS = [
  {
    label: "Read as job length",
    note: "Five hours per clean. One job fills the day.",
    bars: [{ name: "One clean", time: "11:00 to 4:00", width: "100%" }],
    corrected: false,
  },
  {
    label: "What the owner meant",
    note: "Five hours per shift. Two short jobs fit.",
    bars: [
      { name: "Cedar Suite", time: "11:00 to 1:30", width: "50%" },
      { name: "Harbour Studio", time: "1:30 to 4:00", width: "50%" },
    ],
    corrected: true,
  },
];

const ASSISTANT_STEPS = [
  ["Interpret", "Read an ordinary message and match names and dates to real records."],
  ["Preview", "Turn it into typed actions, check the full set, and show what will change."],
  ["Approve", "Apply only after the manager confirms, then reschedule the affected dates."],
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: "var(--text-label)",
        letterSpacing: "var(--tracking-label)",
        textTransform: "uppercase",
        color: "var(--accent-bright, var(--color-project-accent))",
      }}
    >
      {children}
    </p>
  );
}

function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5">
      {items.map((item) => (
        <li key={item} className="py-4" style={{ ...PROSE, borderTop: "1px solid var(--color-line)" }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-wrap gap-4">
      {links.map((link, index) => {
        const external = !link.href.startsWith("#");
        return (
          <Action
            key={link.href}
            href={link.href}
            variant={index === 0 ? "primary" : "secondary"}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.label} {external ? "↗" : "↓"}
          </Action>
        );
      })}
    </div>
  );
}

function WorkWindowDiagram() {
  return (
    <div
      className="p-6 md:p-8 rounded-[var(--radius-default)]"
      style={{ background: "var(--color-surface-1)", border: "1px solid var(--color-line)" }}
    >
      <div className="flex flex-col gap-8">
        {READINGS.map((reading) => (
          <div key={reading.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p style={{ color: "var(--color-text)", fontWeight: 600 }}>{reading.label}</p>
              <p style={{ fontSize: "var(--text-small)", color: "var(--color-text-muted)" }}>{reading.note}</p>
            </div>
            <div className="mt-3 flex gap-1">
              {reading.bars.map((bar) => (
                <div
                  key={bar.name}
                  className="min-w-0 px-3 py-3 rounded-[var(--radius-button)]"
                  style={{
                    width: bar.width,
                    background: reading.corrected
                      ? "color-mix(in srgb, var(--color-project-accent) 26%, var(--color-surface-2))"
                      : "var(--color-surface-2)",
                    border: `1px solid ${reading.corrected ? "var(--color-project-accent)" : "var(--color-line-strong)"}`,
                  }}
                >
                  <p style={{ fontSize: "var(--text-small)", fontWeight: 600, color: "var(--color-text)" }}>{bar.name}</p>
                  <p style={{ fontSize: "var(--text-small)", color: "var(--color-text-muted)" }}>{bar.time}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div
        className="mt-4 flex justify-between"
        style={{ fontSize: "var(--text-small)", color: "var(--color-text-subtle)" }}
      >
        <span>11 a.m.</span>
        <span>4 p.m.</span>
      </div>
    </div>
  );
}

export default function CleanOpsCaseStudy() {
  const cs = getCaseStudy("clean-ops")!;
  const theme = caseStudyTheme["clean-ops"];

  return (
    <div
      className="[&_section[id]]:scroll-mt-28"
      style={
        {
          "--color-project-accent": theme.accent,
          "--accent-bright": `color-mix(in srgb, ${theme.accent} 60%, white)`,
        } as React.CSSProperties
      }
    >
      <section style={BAND.base}>
        <Container variant="standard" className="pt-10 pb-16 md:pb-20">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12 lg:gap-16">
            <div className="min-w-0">
              <CaseStudyHero
                company={cs.company}
                role={cs.role}
                title={cs.title}
                lead={cs.oneLiner}
                meta={cs.timeframe}
                artifacts={cs.artifacts}
              />
              <div className="mt-8">
                <ProjectLinks links={cs.links ?? []} />
              </div>
            </div>
            <CaseStudyTOC items={TOC_ITEMS} />
          </div>

          <Reveal delay={120} className="mt-12 md:mt-16">
            <CaptionedMedia
              src={`${IMG}/schedule.webp`}
              alt={cs.heroMedia!.alt}
              sizes={WIDE_SIZES}
              priority
              interactive={false}
              label="Weekly schedule · synthetic data"
              caption="The week in one place: what is covered, who has each job, why they were chosen, and the one job that still needs a person to decide."
            />
          </Reveal>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Stack variant="section">
            <Section accentLabel anchor="s-glance" label="At a glance">
              <Reveal className="mt-6">
                <CaseStudySnapshot items={cs.atAGlance ?? []} />
              </Reveal>
              <div className="mt-10 grid md:grid-cols-3 gap-x-8 gap-y-6">
                {cs.metrics.map((metric, index) => (
                  <Reveal key={metric.label} delay={index * 70}>
                    <Metric value={metric.value} label={metric.label} qualifier={metric.qualifier} />
                  </Reveal>
                ))}
              </div>
            </Section>
          </Stack>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
            <Section
              accentLabel
              anchor="s-problem"
              number="01"
              label="The owner's problem"
              heading="The schedule lived in his messages and his memory"
            >
              <p className="mt-6" style={PROSE}>
                {cs.problem}
              </p>
              <p className="mt-5" style={PROSE}>
                The brief was incomplete because the process had never been written down. I worked directly with him,
                using real schedule examples to find the rules, then put a working product in front of him early enough
                for his corrections to be cheap.
              </p>
            </Section>
            <Reveal>
              <Label>What I owned</Label>
              <RuledList items={cs.process} />
            </Reveal>
          </div>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-10 items-center">
            <Section
              accentLabel
              anchor="s-feedback"
              number="02"
              label="What feedback changed"
              heading="11 to 4 was the shift, not the job"
            >
              <p className="mt-6" style={PROSE}>
                The owner described the day as 11 a.m. to 4 p.m. Read as the length of each clean, that allows one job
                per person. He meant the team&apos;s work window, so one cleaner could cover two shorter jobs in the
                same building.
              </p>
              <p className="mt-5" style={PROSE}>
                That changed the data model. Job duration and work window became separate values, and the scheduler
                checks both before it pairs jobs.
              </p>
            </Section>
            <Reveal>
              <WorkWindowDiagram />
            </Reveal>
          </div>

          <Reveal className="mt-14">
            <CaptionedMedia
              src={`${IMG}/route.webp`}
              alt="Clean-Ops building route for Cedar Court: Jordan Lee is assigned to both Cedar Suite and Harbour Studio because the units share one building and fit one shift"
              sizes={WIDE_SIZES}
              aspect="aspect-[4/3] md:aspect-[1800/576]"
              objectPosition="left top"
              label="The correction in the product · synthetic data"
              caption="Two one-bedroom jobs become one building route. The reason is written on each assignment."
            />
          </Reveal>

          <div className="mt-12 pt-8 grid lg:grid-cols-[1fr_2fr] gap-x-16 gap-y-3" style={{ borderTop: "1px solid var(--color-line)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", lineHeight: "var(--leading-h3)", color: "var(--color-text)" }}>
              A second correction: one group chat
            </h3>
            <p style={PROSE}>
              He already shared the week in a single team chat. The handoff became one message with names and times that
              he reviews, copies, and sends himself. Payout details stay in the manager&apos;s view.
            </p>
          </div>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-iterations"
            number="03"
            label="Later iterations"
            heading="Automation he can question, override, and approve"
          />

          <div className="mt-10 pt-8" style={{ borderTop: "1px solid var(--color-line)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h2)", lineHeight: "var(--leading-h2)", color: "var(--color-text)" }}>
              Every assignment has a reason
            </h3>
            <div className="mt-5 grid lg:grid-cols-2 gap-x-16 gap-y-4">
              <p style={PROSE}>
                Hard rules run first: availability, lead eligibility, overlaps, and time. Only then does the scheduler
                rank who fits best. If nobody qualifies, it leaves the job open and says why.
              </p>
              <p style={PROSE}>
                When the manager changes an assignment, that choice is locked and later automatic runs leave it alone.
              </p>
            </div>
            <Reveal className="mt-8">
              <CaptionedMedia
                src={`${IMG}/locked.webp`}
                alt="One day in the Clean-Ops schedule: two automatic assignments with written reasons, and one marked Manager choice, Locked"
                sizes={WIDE_SIZES}
                aspect="aspect-square md:aspect-[1800/960]"
                objectPosition="left top"
                label="Reasons and overrides · synthetic data"
                caption="Two automatic assignments explain themselves. The manager's own choice, Parkside Two, is locked."
              />
            </Reveal>
          </div>

          <div className="mt-16 pt-14 grid lg:grid-cols-[1fr_1.1fr] gap-x-14 gap-y-8 items-center" style={{ borderTop: "1px solid var(--color-line)" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h2)", lineHeight: "var(--leading-h2)", color: "var(--color-text)" }}>
                A message becomes a change he approves
              </h3>
              <p className="mt-5" style={PROSE}>
                The manager can type &ldquo;Maya Chen off tomorrow&rdquo; instead of finding the right form. The public
                assistant is deterministic: it uses rules, not a language model, so the same request in the same
                workspace gives the same result.
              </p>
              <ol className="mt-6">
                {ASSISTANT_STEPS.map(([step, detail]) => (
                  <li
                    key={step}
                    className="grid sm:grid-cols-[110px_1fr] gap-x-6 gap-y-1 py-4"
                    style={{ borderTop: "1px solid var(--color-line)" }}
                  >
                    <span style={{ color: "var(--accent-bright)", fontWeight: 600 }}>{step}</span>
                    <span style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>{detail}</span>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal>
              <CaptionedMedia
                src={`${IMG}/assistant.webp`}
                alt="The Clean-Ops assistant previewing Maya Chen as unavailable for one day, with Cancel, Adjust request, and Apply changes buttons"
                sizes={HALF_SIZES}
                aspect="aspect-[1516/1236]"
                label="Preview before apply · synthetic data"
                caption="The proposed change, its date, and its effect on the schedule appear before anything is applied."
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-walkthrough"
            number="04"
            label="Walkthrough"
            heading="From a covered day to a changed week in 63 seconds"
          />
          {/* Column ratio matches the two source ratios (1440:1000 and 390:900),
              so the video and the phone screen land at the same height. */}
          <div className="mt-10 grid md:grid-cols-[1fr_0.3fr] gap-8 items-start">
            <figure>
              <div
                className="aspect-[1440/1000] overflow-hidden rounded-[var(--radius-default)]"
                style={{ background: "#000", border: "1px solid var(--color-line)" }}
              >
                <video
                  src={`${IMG}/walkthrough.mp4`}
                  poster={`${IMG}/walkthrough-poster.jpg`}
                  controls
                  preload="none"
                  playsInline
                  aria-label="63-second captioned walkthrough of Clean-Ops using synthetic data"
                  className="w-full h-full object-contain focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
                />
              </div>
              <figcaption className="mt-3" style={{ fontSize: "var(--text-small)", color: "var(--color-text-muted)" }}>
                Captioned. Review the day, open an assignment reason, ask for a change, approve it, and prepare the team message.
              </figcaption>
            </figure>
            <CaptionedMedia
              src={`${IMG}/today-mobile.webp`}
              alt="The Clean-Ops daily plan on a phone, showing four covered jobs and the reason for the first assignment"
              sizes="(min-width: 768px) 270px, 280px"
              aspect="aspect-[390/900]"
              caption="Built for a phone first, where the manager already works."
              className="w-full max-w-[280px] mx-auto md:max-w-none"
            />
          </div>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-decisions"
            number="05"
            label="Engineering decisions"
            heading="Keep it explainable until the problem outgrows it"
          />
          <div className="mt-10 grid lg:grid-cols-3 gap-10">
            {cs.decisions?.map((decision, index) => (
              <Reveal key={decision.decision} delay={index * 80}>
                <DecisionBlock
                  decision={decision.decision}
                  rationale={decision.rationale}
                  alternatives={decision.alternatives}
                  result={decision.result ?? ""}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-limits"
            number="06"
            label="Evidence and limits"
            heading="What the benchmark shows, and what it cannot"
          />
          <div className="mt-10 grid lg:grid-cols-2 gap-x-16 gap-y-10">
            <Reveal>
              <Label>Synthetic benchmark</Label>
              <RuledList items={cs.outcome} />
            </Reveal>
            <Reveal delay={80}>
              <Label>Still to measure or build</Label>
              <RuledList items={cs.constraints ?? []} />
            </Reveal>
          </div>
          <p
            className="mt-10 pl-6"
            style={{ ...PROSE, borderLeft: "2px solid var(--accent-bright)", fontStyle: "italic" }}
          >
            {cs.note}
          </p>
          <div className="mt-12">
            <ProjectLinks links={cs.links ?? []} />
          </div>
        </Container>
      </section>
    </div>
  );
}
