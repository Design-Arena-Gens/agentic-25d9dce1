const features = [
  {
    title: "Personalized Journeys",
    description:
      "Build dynamic onboarding flows that adapt to every visitor in real time.",
    icon: "🎯",
  },
  {
    title: "Automation Toolkit",
    description:
      "Trigger emails, notifications, and hand-offs automatically when milestones are hit.",
    icon: "⚡️",
  },
  {
    title: "Insightful Analytics",
    description:
      "Understand how your funnel performs with segment-level reporting and predictive scores.",
    icon: "📊",
  },
];

const stats = [
  { label: "Avg. lift in conversions", value: "38%" },
  { label: "Automations launched", value: "12k+" },
  { label: "CSAT rating", value: "4.9/5" },
];

const testimonials = [
  {
    quote:
      "Aurora helped us unify marketing and success under one journey. We shipped personalized experiences in days, not months.",
    name: "Quinn Harper",
    role: "VP Growth, Lumen",
  },
  {
    quote:
      "Our close rates jumped 43% after launching their automations. The insights dashboard is the first thing I check every morning.",
    name: "Jasmin Ortiz",
    role: "Head of Revenue, Driftline",
  },
];

const faqs = [
  {
    question: "Can I integrate Aurora with my existing tools?",
    answer:
      "Yes. Aurora connects with CRMs, email marketing platforms, and data warehouses through native integrations and a REST API.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Start with a 14-day full-featured trial. No credit card required, and you can upgrade or cancel at any time.",
  },
  {
    question: "Is Aurora compliant for enterprise teams?",
    answer:
      "We are SOC 2 Type II certified, GDPR-ready, and offer regional hosting for Enterprise plans.",
  },
];

export default function Home() {
  return (
    <div className="bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 text-base font-bold text-slate-950 shadow-lg shadow-cyan-500/30">
              A
            </span>
            Aurora
          </div>
          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#features">
              Features
            </a>
            <a className="transition hover:text-white" href="#pricing">
              Pricing
            </a>
            <a className="transition hover:text-white" href="#testimonials">
              Stories
            </a>
            <a className="transition hover:text-white" href="#faq">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              className="hidden rounded-full border border-white/20 px-4 py-2 text-sm text-slate-300 transition hover:border-white/40 hover:text-white md:block"
              href="#pricing"
            >
              View Plans
            </a>
            <a
              className="rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:brightness-110"
              href="#cta"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-28 px-6 pb-28 pt-24">
        <section className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-cyan-200/80">
              Journey intelligence
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Turn every interaction into a guided customer journey.
            </h1>
            <p className="text-lg text-slate-300 sm:text-xl">
              Aurora unifies product signals, marketing touchpoints, and human moments so your team can orchestrate standout experiences without code.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-400/40 transition hover:brightness-110"
                href="#cta"
              >
                Get Started Free
              </a>
              <a
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
                href="#features"
              >
                Explore Features
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-left"
                >
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 shadow-2xl shadow-cyan-500/20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.25),_transparent_55%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center justify-between text-xs uppercase text-slate-400">
                <span>Pipeline health</span>
                <span>Live</span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Next best action</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    Engage trial users with a personalized, in-app concierge prompt.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Conversion forecast</p>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="text-4xl font-semibold text-cyan-300">78%</span>
                    <span className="text-xs text-slate-400">(+12% vs last week)</span>
                  </div>
                  <div className="mt-4 h-24 w-full overflow-hidden rounded-xl bg-slate-900">
                    <div className="flex h-full w-full items-end gap-2 px-3">
                      {[35, 55, 62, 80, 72, 90, 78].map((height, index) => (
                        <span
                          key={height + index}
                          className="w-6 rounded-t-full bg-gradient-to-t from-slate-800 via-sky-500/70 to-cyan-200"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <p className="text-sm text-slate-400">Playbook automation</p>
                    <p className="mt-1 text-lg font-semibold text-white">Live customer webinar</p>
                  </div>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-cyan-300">
                    Running
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-12">
          <div className="flex flex-col gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
                Why teams choose Aurora
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Automate, personalize, and optimize in one canvas.
              </h2>
            </div>
            <p className="text-base text-slate-300 lg:max-w-xl">
              From onboarding to advocacy, craft seamless journeys with adaptive branching, AI recommendations, and cross-channel automation synced to your data warehouse.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-lg shadow-sky-500/5 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-sky-400/20"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(125,211,252,0.25),_transparent_60%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative space-y-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    {feature.icon}
                  </span>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-12 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
              Operations
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Give your team a shared source of truth.
            </h2>
            <p className="text-base text-slate-300">
              Aurora centralizes journey data across teams. Assign owners, set guardrails, and let AI proactively surface friction points before they impact revenue.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-sm text-slate-300">Team handoffs</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  Automatically notify the right owner when a segment stalls.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-sm text-slate-300">Versioning</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  Roll back journeys instantly with visual diff history.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-xl shadow-cyan-500/10">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Team health score</span>
              <span>88 / 100</span>
            </div>
            <div className="grid gap-4">
              {["Marketing", "Sales", "Product", "Success"].map((team, idx) => (
                <div key={team} className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{team}</span>
                    <span>{[92, 84, 79, 88][idx]}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-600"
                      style={{ width: `${[92, 84, 79, 88][idx]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-300">
              Weekly insights summarize what changed and who needs to act, so teams stay aligned without another status meeting.
            </p>
          </div>
        </section>

        <section id="testimonials" className="space-y-10">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
              Loved by leaders
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Teams orchestrating journeys at scale rely on Aurora.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-lg shadow-sky-500/10"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(94,234,212,0.18),_transparent_70%)]" />
                <div className="relative space-y-4">
                  <p className="text-lg leading-relaxed text-slate-200">“{testimonial.quote}”</p>
                  <footer className="text-sm font-medium text-slate-400">
                    <span className="text-white">{testimonial.name}</span> · {testimonial.role}
                  </footer>
                </div>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="pricing" className="space-y-10">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
              Pricing
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Flexible plans that scale with your team.
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {["Starter", "Growth", "Enterprise"].map((tier, idx) => {
              const price = ["$49", "$179", "Let\u2019s talk"][idx];
              const description = [
                "Perfect for early teams launching their first automated journeys.",
                "Advanced segmentation, predictive scoring, and team collaboration.",
                "Custom integrations, SSO, and dedicated success partner.",
              ][idx];
              const highlight = idx === 1;
              return (
                <div
                  key={tier}
                  className={`relative flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-lg transition ${
                    highlight
                      ? "border-cyan-400/40 shadow-cyan-400/20"
                      : "hover:-translate-y-1 hover:border-white/30"
                  }`}
                >
                  {highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-3 py-1 text-xs font-semibold text-slate-950">
                      Most popular
                    </span>
                  )}
                  <div>
                    <h3 className="text-xl font-semibold text-white">{tier}</h3>
                    <p className="mt-2 text-4xl font-semibold text-white">{price}</p>
                    <p className="mt-2 text-sm text-slate-300">{description}</p>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-200">
                    {[
                      "Unlimited journeys",
                      "AI recommendations",
                      "Multi-channel automation",
                      "Segment analytics",
                      "Priority support",
                    ]
                      .slice(0, idx === 0 ? 3 : idx === 1 ? 4 : 5)
                      .map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 size-2 rounded-full bg-cyan-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>
                  <a
                    className={`mt-auto inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                      highlight
                        ? "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-slate-950"
                        : "border border-white/20 text-slate-200 hover:border-white/40 hover:text-white"
                    }`}
                    href="#cta"
                  >
                    {highlight ? "Start Growth" : idx === 0 ? "Start Starter" : "Talk to us"}
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        <section id="faq" className="space-y-10">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
              FAQ
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Answers for your team.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="space-y-3 rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="cta"
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-r from-cyan-400/30 via-sky-500/20 to-blue-600/30 px-8 py-16 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(20,184,166,0.25),_transparent_60%)]" />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Ready to orchestrate journeys that feel personal at scale?
            </h2>
            <p className="text-base text-slate-200">
              Launch Aurora in under an hour. Set goals, connect your data, and watch our AI personalize every step for your customers.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/40 transition hover:bg-slate-900"
                href="mailto:hello@aurorajourneys.com"
              >
                Talk to sales
              </a>
              <a
                className="rounded-full border border-slate-100/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-white"
                href="#top"
              >
                Schedule a demo
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Aurora Journeys. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="transition hover:text-white" href="#">
              Privacy
            </a>
            <a className="transition hover:text-white" href="#">
              Terms
            </a>
            <a className="transition hover:text-white" href="mailto:hello@aurorajourneys.com">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
