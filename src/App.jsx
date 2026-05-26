export default function HealthcareAIProfileSite() {
  const contents = [
    { label: "About", href: "#about" },
    { label: "Current direction", href: "#direction" },
    { label: "Focus areas", href: "#focus" },
    { label: "Selected proof points", href: "#proof" },
    { label: "Responsible AI approach", href: "#ai" },
    { label: "Contact", href: "#contact" }
  ];

  const focusAreas = [
    {
      title: "Healthcare fraud analytics",
      body: "Medicare claims analysis, fraud/waste/abuse signals, utilization patterns and investigation-ready findings."
    },
    {
      title: "Federal program integrity",
      body: "Program rules, regulatory guidance, quality measures and stakeholder priorities translated into practical analysis plans."
    },
    {
      title: "AI-ready research operations",
      body: "Clear methodology, assumptions logs, documentation, data validation and reviewable outputs for high-stakes healthcare work."
    }
  ];

  const proofCards = [
    {
      stat: "60+",
      label: "DOJ Civil investigations",
      body: "Supported healthcare fraud investigations through Medicare analytics workstreams."
    },
    {
      stat: "10+",
      label: "Concurrent claims analyses",
      body: "Managed analysis workstreams across legal, technical, clinical and client priorities."
    },
    {
      stat: "15+",
      label: "Benchmarking analyses",
      body: "Compared quality performance against state and national benchmarks."
    },
    {
      stat: "QC",
      label: "Reviewable outputs",
      body: "Produced memos, dashboards, analysis plans, assumptions logs and client-ready findings."
    }
  ];

  const tags = [
    "Medicare analytics",
    "Program integrity",
    "Quality measurement",
    "Responsible AI"
  ];

  return (
    <main className="min-h-screen bg-white text-[#0b0c0c]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#F39200] focus:px-3 focus:py-2 focus:text-[#0b0c0c] focus:outline-none">
        Skip to main content
      </a>

      <header className="bg-[#1C4C6C] text-white shadow-[0_1px_0_rgba(28,76,108,0.24)]">
        <div className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center border border-[#9CBCDC]/70 bg-[#F3F8FD] text-base font-bold text-[#1C4C6C]">
                AR
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-[#D7E8F7]">Personal profile</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">Healthcare Policy & Analytics</p>
              </div>
            </div>
            <nav aria-label="Main navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-base font-bold">
              <a className="hover:text-[#F39200] focus:bg-[#F39200] focus:px-1 focus:text-[#0b0c0c] focus:outline-none" href="#about">About</a>
              <a className="hover:text-[#F39200] focus:bg-[#F39200] focus:px-1 focus:text-[#0b0c0c] focus:outline-none" href="#focus">Focus areas</a>
              <a className="hover:text-[#F39200] focus:bg-[#F39200] focus:px-1 focus:text-[#0b0c0c] focus:outline-none" href="#contact">Contact</a>
            </nav>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-[#2F7AB7] via-[#F39200] to-[#E60083]" />
      </header>

      <section
        id="main-content"
        className="relative overflow-hidden border-b border-[#9CBCDC] bg-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "linear-gradient(#9CBCDC 1px, transparent 1px), linear-gradient(90deg, #9CBCDC 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            backgroundPosition: "-1px -1px"
          }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.1fr_320px] lg:py-14">
          <div>
            <p className="max-w-3xl text-xl font-bold leading-8 text-[#1C4C6C]">
              Medicare analytics, healthcare oversight and responsible AI-ready research
            </p>
            <h1 className="mt-2 max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Adriana Rakshana
            </h1>
            <p className="mt-6 max-w-3xl text-2xl leading-9 text-[#1C4C6C]">
              I help turn complex healthcare rules, claims data and quality measures into clear, defensible findings for investigation, policy and research teams.
            </p>
          </div>

          <aside className="lg:pt-2" aria-label="Profile summary">
            <div className="rounded-sm border border-[#9CBCDC] bg-[#F8FBFE] p-5 shadow-[0_2px_0_rgba(28,76,108,0.12)]">
              <div className="flex items-center gap-3 border-b border-[#9CBCDC] pb-4">
                <div>
                  <p className="text-base font-bold">Available for conversations</p>
                  <p className="mt-1 text-sm leading-5 text-[#1C4C6C]">Healthcare analytics, program integrity and research operations</p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-base font-bold">Looking toward</p>
                <p className="mt-1 text-base leading-6 text-[#1C4C6C]">
                  Healthcare fraud analytics, Medicaid/Medicare program integrity, HEOR-adjacent research operations and AI-enabled healthcare research roles.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="border border-[#9CBCDC] bg-white px-2.5 py-1 text-sm font-bold text-[#1C4C6C]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start" aria-label="Contents">
          <h2 className="text-xl font-bold">Profile sections</h2>
          <ol className="mt-3 space-y-2 border-l-2 border-[#9CBCDC] pl-4 text-base">
            {contents.map((item) => (
              <li key={item.href}>
                <a className="text-[#2F7AB7] underline decoration-2 underline-offset-4 hover:text-[#1C4C6C] focus:bg-[#F39200] focus:text-[#0b0c0c] focus:outline-none" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="mt-8 hidden border-t border-[#9CBCDC] pt-5 lg:block">
            <a href="/Adriana_Rakshana_Resume.pdf" className="inline-flex items-center justify-center border-b-4 border-[#8A5100] bg-[#F39200] px-4 py-2 text-base font-bold text-[#0b0c0c] hover:bg-[#d87f00] focus:bg-[#F39200] focus:text-[#0b0c0c] focus:outline-none focus:ring-4 focus:ring-[#9CBCDC]">
              Download resume
            </a>
          </div>
        </aside>

        <div className="max-w-3xl">
          <section id="about" className="border-b border-[#9CBCDC] pb-10">
            <p className="text-lg font-bold text-[#E60083]">Profile</p>
            <h2 className="mt-2 text-3xl font-bold">About</h2>
            <p className="mt-5 text-lg leading-8">
              I am a healthcare policy and applied research professional with experience supporting federal healthcare program oversight, Medicare policy analysis, quality measurement and evidence-based policy research.
            </p>
            <p className="mt-4 text-lg leading-8">
              My work focuses on making complex healthcare evidence usable: translating program rules, regulatory guidance, claims data and stakeholder priorities into clear reports, dashboards, memos and policy-relevant findings.
            </p>
          </section>

          <section id="direction" className="border-b border-[#9CBCDC] py-10">
            <p className="text-lg font-bold text-[#E60083]">Current direction</p>
            <div className="mt-3 rounded-sm border border-[#9CBCDC] border-l-4 border-l-[#F39200] bg-[#F8FBFE] p-5 shadow-[0_1px_0_rgba(28,76,108,0.12)]">
              <p className="text-xl font-bold leading-8 text-[#1C4C6C]">
                I am interested in roles where healthcare data, policy interpretation and responsible AI can improve oversight, investigation and research workflows.
              </p>
            </div>
          </section>

          <section id="focus" className="border-b border-[#9CBCDC] py-10">
            <p className="text-lg font-bold text-[#E60083]">Focus</p>
            <h2 className="mt-2 text-3xl font-bold">Focus areas</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {focusAreas.map((area) => (
                <article key={area.title} className="rounded-sm border border-[#9CBCDC] border-t-4 border-t-[#E60083] bg-[#F8FBFE] p-5 shadow-[0_1px_0_rgba(28,76,108,0.12)]">
                  <h3 className="text-xl font-bold text-[#1C4C6C]">{area.title}</h3>
                  <p className="mt-3 text-base leading-7">{area.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="proof" className="border-b border-[#9CBCDC] py-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-lg font-bold text-[#E60083]">Evidence</p>
                <h2 className="mt-2 text-3xl font-bold">Selected proof points</h2>
              </div>
              <a className="text-base font-bold text-[#2F7AB7] underline decoration-2 underline-offset-4 hover:text-[#1C4C6C] focus:bg-[#F39200] focus:text-[#0b0c0c] focus:outline-none" href="/Adriana_Rakshana_Resume.pdf">
                View full resume
              </a>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {proofCards.map((point) => (
                <article key={point.label} className="rounded-sm border border-[#9CBCDC] bg-[#F8FBFE] p-5 shadow-[0_1px_0_rgba(28,76,108,0.12)]">
                  <p className="text-5xl font-bold leading-none text-[#1C4C6C]">{point.stat}</p>
                  <h3 className="mt-3 text-xl font-bold">{point.label}</h3>
                  <p className="mt-2 text-base leading-7 text-[#1C4C6C]">{point.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="ai" className="border-b border-[#9CBCDC] py-10">
            <p className="text-lg font-bold text-[#E60083]">Responsible AI approach</p>
            <h2 className="mt-2 text-3xl font-bold">AI works best when the research workflow is already disciplined</h2>
            <p className="mt-5 text-lg leading-8">
              I am interested in AI as a way to improve the speed, clarity and consistency of healthcare research work. In high-stakes settings, that only works when outputs remain well-scoped, documented, validated and reviewed by people with subject-matter judgement.
            </p>
            <div className="mt-6 rounded-sm border border-[#9CBCDC] border-l-4 border-l-[#E60083] bg-[#F8FBFE] p-5 shadow-[0_1px_0_rgba(28,76,108,0.12)]">
              <p className="text-lg leading-8">
                My starting point is practical: clear questions, source trails, assumptions logs, data validation, QC checklists and plain-language communication.
              </p>
            </div>
          </section>

          <section id="contact" className="py-10">
            <p className="text-lg font-bold text-[#E60083]">Next step</p>
            <h2 className="mt-2 text-3xl font-bold">Contact</h2>
            <p className="mt-4 text-lg leading-8 text-[#1C4C6C]">
              Open to conversations about healthcare fraud analytics, Medicaid/Medicare program integrity, health policy analysis, quality measurement and responsible AI-enabled research.
            </p>
            <dl className="mt-5 grid gap-3 text-lg sm:grid-cols-[160px_1fr]">
              <dt className="font-bold">Email</dt>
              <dd><a className="text-[#2F7AB7] underline decoration-2 underline-offset-4 hover:text-[#1C4C6C] focus:bg-[#F39200] focus:text-[#0b0c0c] focus:outline-none" href="mailto:adriana.rakshana@gmail.com">adriana.rakshana@gmail.com</a></dd>
              <dt className="font-bold">Phone</dt>
              <dd><a className="text-[#2F7AB7] underline decoration-2 underline-offset-4 hover:text-[#1C4C6C] focus:bg-[#F39200] focus:text-[#0b0c0c] focus:outline-none" href="tel:+13126612256">312-661-2256</a></dd>
              <dt className="font-bold">LinkedIn</dt>
              <dd><a className="text-[#2F7AB7] underline decoration-2 underline-offset-4 hover:text-[#1C4C6C] focus:bg-[#F39200] focus:text-[#0b0c0c] focus:outline-none" href="https://www.linkedin.com/in/adriana-rakshana" target="_blank" rel="noopener noreferrer">linkedin.com/in/adriana-rakshana</a></dd>
            </dl>
          </section>
        </div>
      </div>

      <footer className="border-t border-[#9CBCDC] bg-[#F3F8FD]">
        <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8 text-sm text-[#1C4C6C]">
          Adriana Rakshana &middot; Healthcare Policy &amp; Analytics
        </div>
      </footer>
    </main>
  );
}
