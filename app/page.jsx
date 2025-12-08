const stats = [
  { label: "Client Rating", value: "4.9 / 5.0" },
  { label: "Professionals Trained", value: "2,500+" },
  { label: "Workshops Delivered", value: "150+" },
];

const services = [
  {
    title: "Career Counselling",
    description:
      "Gain clarity on your goals, strengths, and a practical roadmap for your next career move.",
  },
  {
    title: "CV / Resume Writing",
    description:
      "ATS-friendly, modern resumes tailored to your target roles and locations (India & GCC).",
  },
  {
    title: "Cover Letter Writing",
    description:
      "Role-specific cover letters that connect your story with what hiring managers want.",
  },
  {
    title: "Mock Job Interviews",
    description:
      "Simulated HR + hiring manager rounds with structured feedback and improvement plan.",
  },
  {
    title: "Corporate Training Programs",
    description:
      "Customized workshops for teams on communication, customer success, and leadership.",
  },
  {
    title: "Career Coaching",
    description:
      "1:1 coaching on job search strategy, LinkedIn, networking, and performance at work.",
  },
];

const reasons = [
  "10+ years experience in customer support, leadership, and coaching.",
  "Custom programs for students, professionals, and corporate teams.",
  "Action-focused sessions with real examples, templates, and checklists.",
  "Ongoing support via email/WhatsApp even after the session.",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/90 text-lg font-bold">
              S
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">
                SOSA Consulting & Services
              </p>
              <p className="text-xs text-slate-400">
                Career · Training · Consulting
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-indigo-300">
              Services
            </a>
            <a href="#why-us" className="hover:text-indigo-300">
              Why Us
            </a>
            <a href="#about" className="hover:text-indigo-300">
              About
            </a>
            <a href="#contact" className="hover:text-indigo-300">
              Contact
            </a>
            <a
              href="#contact"
              className="rounded-full border border-indigo-400/70 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/20"
            >
              Free Consultation
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
              Career · Corporate Training · Consulting
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Empowering Careers & Companies
              <span className="block text-indigo-300">
                with practical, hands-on guidance.
              </span>
            </h1>
            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              We help jobseekers, working professionals, and companies build
              strong careers and stronger teams—through resume writing,
              interview coaching, and tailor-made training programs.
            </p>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3"
                >
                  <p className="text-lg font-semibold sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="rounded-full bg-indigo-500 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400"
              >
                Talk to us
              </a>
              <a
                href="#services"
                className="text-sm font-medium text-slate-300 hover:text-indigo-300"
              >
                View services →
              </a>
            </div>

            <p className="text-xs text-slate-500">
              1:1 and group programs available · India & GCC focus
            </p>
          </div>

          {/* Right side visual */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-indigo-500/20 blur-3xl" />
            <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Sample Outcomes
              </p>
              <div className="mt-4 space-y-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="font-medium text-slate-100">
                    From Rejected to Recruited
                  </p>
                  <p className="text-slate-400">
                    Helped jobseekers land roles in India & UAE within 15–30
                    days using optimized CV + targeted strategy.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="font-medium text-slate-100">
                    Corporate Team Upskilling
                  </p>
                  <p className="text-slate-400">
                    Conducted workshops for support & operations teams to boost
                    communication, ownership, and client handling.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="font-medium text-slate-100">
                    End-to-End Career Support
                  </p>
                  <p className="text-slate-400">
                    Resume, LinkedIn, interview coaching, and live feedback so
                    candidates feel confident and prepared.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        id="why-us"
        className="border-b border-slate-800 bg-slate-950/90"
      >
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-10 md:grid-cols-[1.1fr,1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Why choose us
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Taking your career & business
                <span className="block text-indigo-300">
                  to the next level.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-sm text-slate-300 sm:text-base">
                We combine hands-on corporate experience with practical
                coaching. Every session is tailored to your goal—whether it’s
                landing a job abroad, switching careers, or upskilling your
                team.
              </p>
            </div>
            <div className="grid gap-3 text-sm">
              {reasons.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-3"
                >
                  <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-indigo-400/60 text-[11px] text-indigo-200">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="border-b border-slate-800 bg-slate-900/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
              Our Services
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Solutions that shape success.
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              From first-year students to senior managers and entire teams,
              we’ve got you covered.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm"
              >
                <div>
                  <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                    {service.description}
                  </p>
                </div>
                <button className="mt-4 self-start text-xs font-semibold text-indigo-300 hover:text-indigo-200">
                  Learn more →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="about" className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Our Vision
              </p>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">
                To be the trusted bridge that connects talent, opportunity, and
                growth—especially for professionals in India and the GCC.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Our Mission
              </p>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">
                To empower individuals and organizations with clear, actionable
                career strategies, high-impact training, and honest guidance
                that leads to measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-b border-slate-800 bg-slate-900/70"
      >
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-8 md:grid-cols-[1.1fr,1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Contact us
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Ready to get started?
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                Share a bit about your goal, and we’ll respond with suggested
                next steps, pricing, and timelines.
              </p>
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <p>
                  📧{" "}
                  <a
                    href="mailto:syed@sosaconsult.com"
                    className="underline decoration-indigo-400/70 underline-offset-2 hover:text-indigo-300"
                  >
                    syed@sosaconsult.com
                  </a>
                </p>
                <p>📞 +91 95351 43786</p>
                <p>📍 Bengaluru, Karnataka · Online sessions India & GCC</p>
              </div>
            </div>

           {/* Simple form (Formspree) */}
<form
  action="https://formspree.io/f/xzznaejn"
  method="POST"
  className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-5"
>
  <div>
    <label className="block text-xs font-medium text-slate-300">
      Name
    </label>
    <input
      type="text"
      name="name"
      required
      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-400"
      placeholder="Your full name"
    />
  </div>

  <div>
    <label className="block text-xs font-medium text-slate-300">
      Email
    </label>
    <input
      type="email"
      name="email"
      required
      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-400"
      placeholder="you@example.com"
    />
  </div>

  <div>
    <label className="block text-xs font-medium text-slate-300">
      Phone (optional)
    </label>
    <input
      type="tel"
      name="phone"
      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-400"
      placeholder="+91 ..."
    />
  </div>

  <div>
    <label className="block text-xs font-medium text-slate-300">
      What do you need help with?
    </label>
    <textarea
      name="message"
      required
      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-indigo-400"
      rows={4}
      placeholder="Example: Resume + interview prep for UAE HR roles / Team training on customer support…"
    />
  </div>

  <button
    type="submit"
    className="w-full rounded-full bg-indigo-500 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
  >
    Send message
  </button>

  <p className="text-[11px] text-slate-500">
    By submitting, you agree to be contacted via email or WhatsApp
    for this enquiry.
  </p>
</form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SOSA Consulting & Services.</p>
          <p>Career · Training · Consulting</p>
        </div>
      </footer>
    </main>
  );
}
