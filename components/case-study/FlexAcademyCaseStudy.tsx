import { getCaseStudy } from "@/lib/content/case-studies";
import { caseStudyTheme } from "@/lib/content/theme";
import Container from "@/components/layout/Container";
import Grid from "@/components/layout/Grid";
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

const IMG = "/case-studies/flex-academy";
const WIDE_SIZES = "(min-width: 1024px) 1160px, 96vw";
const HALF_SIZES = "(min-width: 1024px) 560px, 96vw";
const PHONE_SIZES = "(min-width: 1024px) 300px, 320px";
// Exact source ratios, so a full screen fills its frame with no letterbox slivers.
const DESKTOP_SHOT = "aspect-[1440/820]";
const PHONE_SHOT = "aspect-[390/844]";

const TOC_ITEMS = [
  { href: "#s-glance", label: "At a glance" },
  { href: "#s-problem", label: "The problem" },
  { href: "#s-routing", label: "Offer routing" },
  { href: "#s-architecture", label: "Page architecture" },
  { href: "#s-decisions", label: "Key decisions" },
  { href: "#s-flows", label: "Conversion flows" },
  { href: "#s-responsive", label: "Responsive + motion" },
  { href: "#s-outcome", label: "Outcome and limits" },
  { href: "#s-reflection", label: "Reflection" },
];

const BAND = {
  base: { background: "var(--color-bg)" },
  tint: { background: "var(--color-surface-1)", borderTop: "1px solid var(--color-line)" },
  bordered: { background: "var(--color-bg)", borderTop: "1px solid var(--color-line)" },
} as const;

const ROUTES = [
  {
    label: "Launch offer",
    title: "Register for the free webinar",
    body: "A lower-commitment path for operators still building the foundation. The flow collects only name, email, and country before confirming the date and offering an add-to-calendar action.",
    status: "Primary · lower commitment",
  },
  {
    label: "Scale offer",
    title: "Book a free strategy call",
    body: "The dominant route for operators already feeling the operational ceiling. A four-field qualifier prepares the team, then hands off to a calendar and explicit booking confirmation.",
    status: "Primary · dominant route",
  },
  {
    label: "Not ready to talk",
    title: "Get the scaling checklist",
    body: "A secondary email route that preserves value for visitors who are not ready for either commitment without competing with the two offers.",
    status: "Secondary conversion",
  },
];

const ARCHITECTURE = [
  ["01", "Promise", "Name the transformation and audience in one glance."],
  ["02", "Problem", "Make the 5–30 unit operating ceiling visible."],
  ["03", "System handoff", "Show the listing becoming one source of truth."],
  ["04", "Method", "Explain four operating layers as an installation sequence."],
  ["05", "Proof + programme", "Connect founder credibility to the twelve-week delivery model."],
  ["06", "Fit + action", "Let visitors self-qualify, resolve objections, and choose a route."],
];

const FLOW_STEPS = [
  {
    label: "Webinar",
    steps: "CTA → short registration → date confirmation → add to calendar",
    intent: "Learn before committing to the programme.",
  },
  {
    label: "Strategy call",
    steps: "CTA → four-field qualifier → calendar handoff → booking confirmation",
    intent: "Pressure-test whether the Scale programme fits.",
  },
  {
    label: "Checklist",
    steps: "CTA → email capture → delivery confirmation",
    intent: "Keep moving without starting a conversation yet.",
  },
];

const FLOW_SHOTS = [
  {
    src: "live-call-qualifier.webp",
    alt: "Strategy-call form asking for units today, 12-month target, city or region, and implementation budget",
    label: "Scale · qualifier",
    caption: "Four questions that make the call useful, with the reason for asking stated above the form.",
  },
  {
    src: "live-call-calendar.webp",
    alt: "Strategy-call calendar step offering three sample times and a way back to the details",
    label: "Scale · calendar handoff",
    caption: "Sample times show the handoff inside the prototype. Choosing one leads to a confirmation.",
  },
  {
    src: "live-webinar-form.webp",
    alt: "Webinar registration form asking for name, email, and country",
    label: "Launch · registration",
    caption: "A shorter form for the lower-commitment offer, with the session explained before details are requested.",
  },
  {
    src: "live-webinar-confirmation.webp",
    alt: "Webinar confirmation showing the date and time with an add-to-calendar button",
    label: "Launch · confirmation",
    caption: "The date and an add-to-calendar action replace a generic success message.",
  },
];

const MOBILE_CHANGES = [
  ["Message", "The headline and offer copy stay first, set at a readable size instead of scaled down."],
  ["Actions", "The strategy call keeps the only filled button. The webinar and checklist sit beneath it in quieter styles."],
  ["Operating layer", "The side card moves below the actions, so it supports the choice instead of competing with it."],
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
    <ul className="mt-6">
      {items.map((item, index) => (
        <li
          key={item}
          className="grid grid-cols-[42px_1fr] gap-4 py-5"
          style={{ borderTop: "1px solid var(--color-line)" }}
        >
          <span style={{ fontFamily: "var(--font-display)", color: "var(--accent-bright, var(--color-project-accent))" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function FlexAcademyCaseStudy() {
  const cs = getCaseStudy("flex-academy")!;
  const theme = caseStudyTheme["flex-academy"];

  return (
    <div
      className="min-w-0 [&_section[id]]:scroll-mt-28"
      style={
        {
          "--color-project-accent": theme.accent,
          "--accent-bright": "#d9ff3f",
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
                title={cs.title.replace("high-intent", "high\u2060-\u2060intent")}
                lead={cs.oneLiner}
                meta={cs.timeframe}
                artifacts={cs.artifacts}
              />
              <div className="mt-8 flex flex-wrap gap-4">
                {cs.links?.map((link, index) => (
                  <Action
                    key={link.href}
                    href={link.href}
                    variant={index === 0 ? "primary" : "secondary"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} ↗
                  </Action>
                ))}
              </div>
            </div>
            <CaseStudyTOC items={TOC_ITEMS} />
          </div>

          <Reveal delay={120} className="mt-12 md:mt-16">
            <CaptionedMedia
              src={`${IMG}/live-hero.webp`}
              alt="The final Flex Academy desktop hero with two offer routes and an operating-layer card"
              sizes={WIDE_SIZES}
              aspect={DESKTOP_SHOT}
              priority
              interactive={false}
              label="Live prototype · desktop"
              caption="The hero identifies the 5–30 unit audience, states the operating transformation, and makes both primary offers visible without turning the first screen into a form."
            />
          </Reveal>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Stack variant="section">
            <Section accentLabel anchor="s-glance" label="At a glance">
              <Reveal className="mt-6">
                <CaseStudySnapshot
                  items={[
                    ...(cs.atAGlance ?? []),
                    { label: "Role", value: cs.role },
                    { label: "Tools", value: cs.toolTags.join(", ") },
                  ]}
                />
              </Reveal>
            </Section>

            <Section accentLabel number="01" label="Design coverage" heading="What the assessment contains">
              <Grid className="mt-8">
                {cs.metrics.map((metric, index) => (
                  <div key={metric.label} className="col-span-2 lg:col-span-3">
                    <Reveal delay={index * 70}>
                      <Metric value={metric.value} label={metric.label} qualifier={metric.qualifier} />
                    </Reveal>
                  </div>
                ))}
              </Grid>
            </Section>
          </Stack>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-10 items-start">
            <Section
              accentLabel
              anchor="s-problem"
              number="02"
              label="The problem"
              heading="Two commitments, one unfamiliar programme"
            >
              <p className="mt-6" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
                {cs.problem}
              </p>
            </Section>
            <Reveal>
              <div className="p-6 md:p-8 rounded-[var(--radius-default)]" style={{ background: "var(--color-surface-1)", border: "1px solid var(--color-line)" }}>
                <Label>Audience tension</Label>
                <p className="mt-5" style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h2)", lineHeight: "var(--leading-h2)" }}>
                  More units should not mean more chaos.
                </p>
                <p className="mt-5" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
                  The target operator has demand. The bottleneck is that pricing, inbox, cleaning, and owner decisions still compete for the founder. The page therefore sells an operating layer, not more information.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 pt-12" style={{ borderTop: "1px solid var(--color-line)" }}>
            <Section accentLabel anchor="s-routing" number="03" label="Offer routing" heading="One page, two primary intents">
              <p className="mt-5 max-w-[70ch]" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
                The Scale strategy call is the visual default because the page centres on operators already feeling the ceiling. The Launch webinar remains a complete primary route; the checklist is deliberately secondary.
              </p>
            </Section>
            <Grid className="mt-10">
              {ROUTES.map((route, index) => (
                <div key={route.title} className="col-span-4">
                  <Reveal delay={index * 80} className="h-full">
                    <article className="h-full pt-5" style={{ borderTop: `2px solid ${index === 1 ? "var(--accent-bright)" : "var(--color-line-strong)"}` }}>
                      <Label>{route.label}</Label>
                      <h3 className="mt-4" style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", lineHeight: "var(--leading-h3)" }}>
                        {route.title}
                      </h3>
                      <p className="mt-4" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>{route.body}</p>
                      <p className="mt-6" style={{ fontSize: "var(--text-label)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--color-text-subtle)" }}>
                        {route.status}
                      </p>
                    </article>
                  </Reveal>
                </div>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-architecture"
            number="04"
            label="Page architecture"
            heading="A persuasion sequence, not a stack of sections"
          />
          <div className="mt-10">
            {ARCHITECTURE.map(([number, title, body], index) => (
              <Reveal key={number} delay={(index % 3) * 60}>
                <div className="grid grid-cols-[56px_1fr] md:grid-cols-[72px_240px_1fr] gap-x-5 gap-y-1 md:gap-x-8 py-6" style={{ borderTop: "1px solid var(--color-line)" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", color: "var(--accent-bright)" }}>{number}</span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", lineHeight: "var(--leading-h3)", color: "var(--color-text)" }}>{title}</h3>
                  <p className="col-start-2 md:col-start-3" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section accentLabel anchor="s-decisions" number="05" label="Key decisions" heading="Polish came from removing ambiguity">
            <p className="mt-5 max-w-[70ch]" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
              The visual system mattered, but the strongest improvements came from deciding what the page should prioritize and what it could safely leave quiet.
            </p>
          </Section>
          <div className="mt-12 grid lg:grid-cols-3 gap-10">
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

          <Reveal className="mt-16">
            <CaptionedMedia
              src={`${IMG}/live-final-cta.webp`}
              alt="The final CTA section with an operating-layer summary"
              sizes={WIDE_SIZES}
              aspect={DESKTOP_SHOT}
              interactive={false}
              label="Narrative return"
              caption="The closing section returns to the core promise and the same four-layer model, rather than introducing a new metaphor at the point of conversion."
            />
          </Reveal>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-flows"
            number="06"
            label="Conversion flows"
            heading="A button is not a complete commitment state"
          >
            <p className="mt-5 max-w-[72ch]" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
              Each route contains the information exchange, the next-step handoff, and a confirmation that tells the visitor what happened. This was also the most important brief-compliance correction during refinement.
            </p>
          </Section>

          <Grid className="mt-10">
            {FLOW_STEPS.map((flow, index) => (
              <div key={flow.label} className="col-span-4">
                <Reveal delay={index * 80}>
                  <div className="pt-5" style={{ borderTop: "1px solid var(--color-line-strong)" }}>
                    <Label>{flow.label}</Label>
                    <p className="mt-4" style={{ color: "var(--color-text)", fontWeight: 600, lineHeight: "var(--leading-body-l)" }}>{flow.steps}</p>
                    <p className="mt-3" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>{flow.intent}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </Grid>

          <div className="mt-14 grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {FLOW_SHOTS.map((shot, index) => (
              <Reveal key={shot.src} delay={(index % 2) * 80}>
                <CaptionedMedia
                  src={`${IMG}/${shot.src}`}
                  alt={shot.alt}
                  sizes={HALF_SIZES}
                  aspect="aspect-[900/788]"
                  label={shot.label}
                  caption={shot.caption}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-20">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12 lg:gap-20 items-center">
            <div>
              <Section
                accentLabel
                anchor="s-responsive"
                number="07"
                label="Responsive + motion"
                heading="Recomposed for mobile, then animated with restraint"
              >
                <p className="mt-5" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
                  At 390px, the message, actions, and operating-layer card become one vertical reading order instead of a compressed desktop grid. The live prototype pins the hero long enough for the next section to rise over it, then releases into normal scrolling.
                </p>
              </Section>
              <dl className="mt-8">
                {MOBILE_CHANGES.map(([term, detail]) => (
                  <div key={term} className="grid sm:grid-cols-[160px_1fr] gap-x-6 gap-y-1 py-4" style={{ borderTop: "1px solid var(--color-line)" }}>
                    <dt style={{ color: "var(--color-text)", fontWeight: 600 }}>{term}</dt>
                    <dd style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>{detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 p-6 rounded-[var(--radius-default)]" style={{ background: "var(--color-surface-1)", border: "1px solid var(--color-line)" }}>
                <Label>Motion rule</Label>
                <p className="mt-4" style={{ color: "var(--color-text)", lineHeight: "var(--leading-body-l)" }}>
                  Movement establishes hierarchy and continuity. It does not delay access to the offers, imply that decorative arrows are clickable, or rescue weak spacing.
                </p>
              </div>
            </div>
            <Reveal className="w-full max-w-[320px] mx-auto">
              <CaptionedMedia
                src={`${IMG}/mobile-hero.png`}
                alt="The Flex Academy mobile hero"
                sizes={PHONE_SIZES}
                aspect={PHONE_SHOT}
                interactive={false}
                label="390px mobile hero · Figma"
                caption="The hierarchy stays intact when the two-column desktop composition becomes a single vertical sequence."
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section style={BAND.tint}>
        <Container variant="standard" className="py-16 md:py-20">
          <Section
            accentLabel
            anchor="s-outcome"
            number="08"
            label="Outcome and limits"
            heading="What this work demonstrates, and what it does not"
          />
          <Grid className="mt-10">
            <div className="col-span-4 lg:col-span-6">
              <Reveal>
                <Label>Demonstrated</Label>
                <RuledList items={cs.outcome} />
              </Reveal>
            </div>
            <div className="col-span-4 lg:col-span-6">
              <Reveal delay={80}>
                <Label>Not yet validated</Label>
                <RuledList
                  items={[
                    "Visitor comprehension with the actual audience",
                    "Route preference between Launch and Scale",
                    "Form and calendar completion rates",
                    "Conversion or revenue impact",
                    "Production accessibility and analytics",
                  ]}
                />
              </Reveal>
            </div>
          </Grid>

          <Reveal className="mt-12">
            <p className="max-w-[86ch] pl-6" style={{ borderLeft: "2px solid var(--accent-bright)", color: "var(--color-text-muted)", fontStyle: "italic", lineHeight: "var(--leading-body-l)" }}>
              {cs.note}
            </p>
          </Reveal>
        </Container>
      </section>

      <section style={BAND.bordered}>
        <Container variant="standard" className="py-16 md:py-24">
          <Section
            accentLabel
            anchor="s-reflection"
            number="09"
            label="Reflection"
            heading="The most important correction was architectural, not visual"
          />
          <div className="mt-10 grid lg:grid-cols-[.8fr_1.2fr] gap-12">
            <div className="self-start p-6 md:p-8 rounded-[var(--radius-default)]" style={{ background: "var(--color-surface-1)", border: "1px solid var(--color-line)" }}>
              <Label>Recommended next test</Label>
              <p className="mt-4" style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body-l)" }}>
                {cs.whatIdImprove}
              </p>
            </div>
            <div className="lg:-mt-6 order-first lg:order-none">
              <RuledList items={cs.reflection ?? []} />
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            {cs.links?.map((link, index) => (
              <Action
                key={link.href}
                href={link.href}
                variant={index === 0 ? "primary" : "secondary"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} ↗
              </Action>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
