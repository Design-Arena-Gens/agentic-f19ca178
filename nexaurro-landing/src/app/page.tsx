import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Globe,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    title: "Digital Marketing Growth",
    description:
      "Full-funnel campaigns, lifecycle automation, and data-backed performance marketing that converts curiosity into loyal customers.",
    icon: TrendingUp,
    highlights: ["SEO + SEM", "Paid Social", "Lifecycle Automation"],
  },
  {
    title: "Website Experience",
    description:
      "High-performing websites engineered for speed, accessibility, and effortless content management across any device.",
    icon: Globe,
    highlights: ["Headless & CMS", "Conversion Optimization", "Analytics"],
  },
  {
    title: "UI · UX Design",
    description:
      "Research-led product design that balances usability with brand storytelling to craft memorable digital journeys.",
    icon: Paintbrush,
    highlights: ["Product Discovery", "Design Systems", "Prototype Testing"],
  },
  {
    title: "Business Solutions",
    description:
      "Strategic consulting, automation, and cross-team enablement to modernize how your organization ships digital value.",
    icon: BrainCircuit,
    highlights: ["Automation", "Data Intelligence", "Team Enablement"],
  },
];

const metrics = [
  { value: "140%", label: "Avg. ROI in 6 months" },
  { value: "47", label: "Product launches accelerated" },
  { value: "28", label: "Markets activated" },
  { value: "98%", label: "Client retention rate" },
];

const process = [
  {
    title: "Discover",
    description:
      "Map critical customer journeys, audit your stack, and align on success metrics that matter for growth.",
    icon: Sparkles,
  },
  {
    title: "Design",
    description:
      "Shape differentiated brand stories and digital experiences with rapid prototyping and validation sprints.",
    icon: Paintbrush,
  },
  {
    title: "Launch",
    description:
      "Ship and optimize with measurable impact through iterative delivery, experimentation, and automation.",
    icon: BarChart3,
  },
  {
    title: "Scale",
    description:
      "Integrate performance intelligence, team training, and continuous improvement into your operating rhythm.",
    icon: ShieldCheck,
  },
];

const testimonials = [
  {
    quote:
      "Nexaurro translated an ambitious roadmap into a launch-ready platform in record time, while building the analytics foundation our marketing team needed.",
    name: "Cynthia Allen",
    role: "Chief Marketing Officer, LuminaTech",
  },
  {
    quote:
      "Their ability to blend brand, UX, and automation unlocked a 3x pipeline increase without expanding our team. Nexaurro feels like an extension of our company.",
    name: "Rahul Patel",
    role: "VP Growth, ScaleForge",
  },
];

const partners = [
  "HubSpot",
  "Webflow",
  "Figma",
  "Stripe",
  "Shopify",
  "Notion",
  "Zapier",
  "Segment",
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-60">
        <div className="pointer-events-none absolute inset-0 bg-hero" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand/25 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-24 pt-12 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2 text-xl font-semibold">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-brand">
              N
            </span>
            <span className="bg-gradient-to-r from-white via-white to-cyan-200 bg-clip-text text-transparent">
              Nexaurro
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#services" className="transition hover:text-foreground">
              Services
            </a>
            <a href="#process" className="transition hover:text-foreground">
              Process
            </a>
            <a href="#insights" className="transition hover:text-foreground">
              Insights
            </a>
            <a href="#contact" className="transition hover:text-foreground">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-medium text-white transition hover:border-brand hover:bg-brand hover:shadow-glow"
          >
            Schedule a call
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </header>

        <section className="mt-20 grid flex-1 gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200/70">
              <span className="h-1 w-1 rounded-full bg-cyan-200/60" />
              Digital impact studio
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Building standout digital experiences that scale your business.
              </h1>
              <p className="text-lg leading-relaxed text-slate-300">
                Nexaurro blends strategy, design, and engineering to unlock the next chapter of growth. We partner with marketing and product teams to launch conversion-ready experiences, automate operations, and build customer love.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-secondary/90"
              >
                Start a project
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                Explore offerings
              </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/5 bg-white/5 p-4 backdrop-blur-md"
                >
                  <p className="text-2xl font-semibold text-white">{item.value}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden h-full min-h-[420px] rounded-3xl border border-white/5 bg-white/[0.03] p-10 backdrop-blur-xl shadow-2xl shadow-cyan-950/60 lg:flex">
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute -inset-x-24 -top-24 h-[420px] rounded-full bg-gradient-to-br from-brand/30 via-cyan-300/20 to-transparent blur-3xl" />
            </div>
            <div className="relative flex w-full flex-col justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Signatures
                </p>
                <h2 className="mt-4 text-3xl font-semibold text-white">
                  End-to-end partners for product-led brands.
                </h2>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Multi-disciplinary squads embedded with your team to move from idea to scaled impact without the operational overhead.
                </p>
              </div>
              <div className="space-y-4">
                {["Immersive brand storytelling", "Composable tech stacks", "Full funnel intelligence"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                    >
                      <div className="h-2 w-2 rounded-full bg-cyan-400" />
                      {item}
                    </div>
                  ),
                )}
              </div>
              <div className="flex items-center gap-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">
                    Core capabilities
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Growth strategy, design systems, engineering automation, analytics enablement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-28" id="services">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                What we deliver
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Services engineered for lasting growth
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Nexaurro assembles senior strategists, designers, and technologists into hybrid teams that align with your goals and ship measurable outcomes every sprint.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl transition hover:border-brand/30"
              >
                <div className="absolute inset-0 -translate-y-1/3 scale-125 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="h-full w-full bg-callout" />
                </div>
                <service.icon className="relative h-10 w-10 text-brand" />
                <h3 className="relative mt-6 text-2xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="relative mt-4 text-sm text-slate-300">
                  {service.description}
                </p>
                <div className="relative mt-6 flex flex-wrap gap-3 text-xs">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/70"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-28" id="insights">
          <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.04] p-10">
            <div className="absolute inset-0 bg-gradient-to-r from-brand/20 via-transparent to-brand-secondary/20 opacity-60" />
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                  Proof of impact
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  From fragmented journeys to a unified revenue engine
                </h2>
                <p className="text-sm text-slate-300">
                  We partnered with cloud platform NovaStack to rebuild their website, automate lead routing, and launch lifecycle campaigns. The result: pipeline doubled, churn dropped by 32%, and the sales team gained complete visibility into deal health.
                </p>
              </div>
              <div className="relative grid gap-4 rounded-2xl border border-white/10 bg-white/10 p-6">
                <div className="flex justify-between gap-12">
                  <div>
                    <p className="text-3xl font-semibold text-white">2.3x</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Marketing Qualified Leads
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-white">-32%</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Customer churn
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-cyan-200" />
                    Sales-ready velocity within eight weeks
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-cyan-200" />
                    Automated insights for every customer touchpoint
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-cyan-200" />
                    Custom reporting layered on segment-based journeys
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-28" id="process">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                How we partner
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                A collaborative model built for velocity
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Co-create with a multi-disciplinary squad that embeds within your workflow, maintains transparency, and documents every iteration for sustainable outcomes.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl transition hover:border-brand/40"
              >
                <div className="absolute inset-0 opacity-10 transition group-hover:opacity-20">
                  <div className="h-full w-full bg-hero" />
                </div>
                <div className="relative flex items-center justify-between">
                  <span className="text-sm font-semibold text-cyan-200/70">
                    0{index + 1}
                  </span>
                  <step.icon className="h-9 w-9 text-brand" />
                </div>
                <h3 className="relative mt-6 text-2xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="relative mt-3 text-sm text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28">
          <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.04]">
            <div className="relative flex flex-col gap-12 p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-8">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                  Partners trust
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Digital leaders who scale with Nexaurro
                </h2>
                <div className="space-y-6 text-sm text-slate-300">
                  {testimonials.map((item) => (
                    <figure key={item.name} className="space-y-3">
                      <blockquote className="text-lg text-white/90">
                        “{item.quote}”
                      </blockquote>
                      <figcaption className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        {item.name} · {item.role}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex animate-marquee gap-8 whitespace-nowrap text-sm text-slate-300">
                  {[...partners, ...partners].map((partner, index) => (
                    <span key={`${partner}-${index}`} className="inline-flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-cyan-200" />
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-28" id="contact">
          <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-brand/10 p-10 text-white backdrop-blur-md">
            <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand-secondary/60 to-brand opacity-60" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                  Take the next step
                </p>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  Let’s map your next launch or growth initiative
                </h2>
                <p className="text-sm text-white/80">
                  Tell us about your goals and timelines. We’ll assemble a tailored Nexaurro squad and return with a roadmap within five business days.
                </p>
              </div>
              <div className="grid gap-4 text-sm">
                <a
                  href="mailto:hello@nexaurro.com"
                  className="inline-flex items-center justify-between rounded-full border border-white/40 bg-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/25"
                >
                  hello@nexaurro.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://cal.com/nexaurro/discovery"
                  className="inline-flex items-center justify-between rounded-full border border-white/40 bg-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/25"
                >
                  Book a discovery session
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Nexaurro. Crafted for modern growth teams.</span>
          <div className="flex gap-6">
            <a href="#services" className="transition hover:text-white/80">
              Services
            </a>
            <a href="#process" className="transition hover:text-white/80">
              Process
            </a>
            <a href="mailto:hello@nexaurro.com" className="transition hover:text-white/80">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
