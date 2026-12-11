import { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config'

interface MilestonesReaderProps {
  onBack: () => void
}

const TOC_ITEMS = [
  { id: 'who-we-are', num: '01', label: 'Who We Are' },
  { id: 'empower', num: '02', label: 'SEEIA Empower 1.0' },
  { id: 'diaspora-services', num: '03', label: 'Working with the Diaspora' },
  { id: 'seeia-build', num: '3.1', label: 'SEEIA Build', sub: true },
  { id: 'kekooye', num: '3.2', label: 'Kékòóyè Partnership', sub: true },
  { id: 'donor-dashboard', num: '3.3', label: 'Donor Dashboard', sub: true },
  { id: 'sdgs', num: '04', label: 'SDG Alignment' },
  { id: 'support-us', num: '05', label: 'How You Can Support' },
]

const AT_A_GLANCE = [
  { label: 'Founded by', value: 'African diaspora communities' },
  { label: 'Headquarters', value: 'Lagos, Nigeria' },
  { label: 'Countries of operation', value: 'Nigeria, Ghana and Kenya' },
  { label: 'Focus', value: 'Diaspora-led economic & entrepreneurial development' },
  { label: 'Reach to date', value: 'SEEIA 1.0 currently at its preliminary phase' },
]

const PILLARS = [
  {
    title: 'Business Hub',
    desc: 'A digital gateway connecting diaspora investors with vetted business opportunities, market entry support and investment-readiness resources.',
  },
  {
    title: 'Project Funding & Management',
    desc: 'Structuring, funding and managing human-development projects, from scholarships to skills-acquisition programmes.',
  },
  {
    title: 'Workforce',
    desc: 'A trusted directory connecting diaspora investors with vetted professionals, artisans and service providers.',
  },
  {
    title: 'Brain Circulation & Early Childhood Education',
    desc: 'Channelling diaspora expertise back into the continent and investing in foundational education.',
  },
]

const PATHWAYS = [
  {
    pathway: '1. Skills to income',
    how: 'Youth receive market-aligned digital and technical skills, build portfolio-ready competencies, and access freelance, remote or entry-level jobs.',
    outcome: 'Income generation within 3 to 6 months',
  },
  {
    pathway: '2. Skills to enterprise to jobs',
    how: 'High-performing participants receive startup funding and business mentorship, then launch or scale businesses.',
    outcome: 'Business survival and at least 3 jobs created per startup',
  },
  {
    pathway: '3. Diaspora to capital to ecosystem',
    how: 'The diaspora provides funding, mentorship and market access. SEEIA structures this engagement so capital and expertise flow into the local ecosystem.',
    outcome: 'Increased capital flow and a stronger enterprise ecosystem',
  },
]

const THREE_YEAR_TARGETS = [
  { metric: '1,500', label: 'Youth trained' },
  { metric: '15', label: 'Startups funded' },
  { metric: '300+', label: 'Mentorship sessions' },
  { metric: '3+ / yr', label: 'Publications & insights' },
  { metric: '60%+', label: 'Youth earning income within 6 months' },
  { metric: '70%+', label: 'Startup survival rate after 12 months' },
  { metric: '45+', label: 'Jobs created by funded startups' },
  { metric: '50%+', label: 'Youth in digital, agritech & green sectors' },
  { metric: 'Annual', label: 'Diaspora investment into youth enterprises' },
]

const BUILD_STEPS = [
  'Create a profile and describe your project: type, location, size, budget range and timeline.',
  'Browse the professional pool, including qualifications, registration status and past projects.',
  'Choose your preferred professionals. SEEIA does not push any particular one.',
  'Agree scope, cost and schedule in a written contract with a payment schedule.',
  'A SEEIA project manager is assigned as your point of contact and supervises delivery.',
  'The project manager inspects each stage and uploads reports and photos to the app.',
  'Payment for each stage is released only after the project manager verifies the work.',
  'At handover, the project is inspected, defects are corrected and you receive a handover report and documents.',
]

const MILESTONE_SCHEDULE = [
  { stage: 'Mobilisation', share: 20 },
  { stage: 'Foundation', share: 30 },
  { stage: 'Structure and roofing', share: 30 },
  { stage: 'Finishing', share: 15 },
  { stage: 'Retention (released after defects-liability period)', share: 5 },
]

const SDG_ROWS = [
  {
    programme: 'SEEIA Empower 1.0',
    goals: ['SDG 4', 'SDG 8', 'SDG 10', 'SDG 17'],
    desc: 'Builds market-relevant skills, supports youth employment and enterprise, widens access to networks and capital, and links the diaspora, local talent and partners.',
  },
  {
    programme: 'SEEIA Build',
    goals: ['SDG 8', 'SDG 9', 'SDG 11', 'SDG 17'],
    desc: 'Creates work for skilled professionals, raises construction quality and standards, supports safer, better-built homes and brings diaspora capital into local economies through trusted partnerships.',
  },
  {
    programme: 'Kékòóyè Learning Partnership & SEEIA adult curriculum',
    goals: ['SDG 4', 'SDG 8', 'SDG 9', 'SDG 10'],
    desc: 'Expands access to practical skills for adults now and builds toward a SEEIA-owned curriculum that raises the quality and reach of vocational and technical learning, using digital technology to reach people who cannot attend in-person training.',
  },
  {
    programme: 'Donor Dashboard',
    goals: ['SDG 16', 'SDG 17'],
    desc: 'Promotes transparent, accountable institutions and strengthens trust and collaboration between SEEIA, donors and partners.',
  },
]

const SUPPORT_WAYS = [
  { title: 'Build with us', desc: 'Register your interest in SEEIA Build and tell us about your project.' },
  { title: 'Give with visibility', desc: 'Support SEEIA Empower 1.0, the scholarship or the farming skills campaign, and follow your impact on the Donor Dashboard.' },
  { title: 'Invest', desc: 'Support youth enterprises through SEEIA’s funding and incubation pathways.' },
  { title: 'Learn or contribute', desc: 'Take a course through our Kékòóyè collaboration and help shape SEEIA’s own adult curriculum by sharing your expertise.' },
  { title: 'Mentor', desc: 'Register your interest in mentoring young talent. The SEEIA Mentor-Mentee App is being prepared for launch.' },
  { title: 'Partner with us', desc: 'Foundations, companies and institutions can co-fund, sponsor or collaborate on programmes.' },
  { title: 'Spread the word', desc: 'Share this publication with your network.' },
]

export default function MilestonesReader({ onBack }: MilestonesReaderProps) {
  const [activeId, setActiveId] = useState('who-we-are')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const sections = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(id)
    }
  }

  return (
    <div className="reader-shell">
      {/* Top Sticky Reader Bar */}
      <header className="reader-topbar">
        <div className="container reader-topbar-inner">
          <button type="button" onClick={onBack} className="reader-back-btn">
            <span aria-hidden="true">←</span> Back to overview
          </button>

          <span className="reader-topbar-title">SEEIA Connect · Milestones</span>

          <div className="reader-topbar-actions">
            <a
              href={SITE_CONFIG.documents.pdf}
              download="SEEIA-Connect-Milestones.pdf"
              className="btn btn-primary btn-sm"
            >
              Download PDF
            </a>
            <a
              href={SITE_CONFIG.documents.docx}
              download="SEEIA-Connect-Milestones-Original.docx"
              className="btn btn-outline-light btn-sm reader-docx-btn"
            >
              DOCX
            </a>
          </div>
        </div>
      </header>

      {/* Editorial Cover Banner */}
      <section className="reader-cover">
        <div className="container reader-cover-inner">
          <p className="section-label">Founder-Approved Publication</p>
          <h1 className="reader-cover-title">SEEIA Connect</h1>
          <p className="reader-cover-tagline">
            A diaspora-led movement for Africa’s economic renewal
          </p>
          <div className="accent-bar" aria-hidden="true" style={{ margin: '1.25rem 0' }} />
          <p className="reader-cover-sub">
            Securing Economic and Entrepreneurial Initiatives in Africa
          </p>

          <dl className="reader-glance-grid" aria-label="At a glance">
            {AT_A_GLANCE.map((item) => (
              <div key={item.label} className="reader-glance-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="orange-sweep" aria-hidden="true" />

      {/* Mobile Jump Bar */}
      <nav className="reader-mobile-toc" aria-label="Document sections">
        <div className="reader-mobile-toc-scroll">
          {TOC_ITEMS.filter((i) => !i.sub).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`reader-pill${activeId === item.id ? ' active' : ''}`}
            >
              <span>{item.num}</span> {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Two-Column Reader */}
      <main id="main" className="container reader-layout">
        <aside className="reader-sidebar" aria-label="Table of contents">
          <p className="reader-sidebar-heading">Contents</p>
          <ul className="reader-toc-list">
            {TOC_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`reader-toc-link${item.sub ? ' sub' : ''}${
                    activeId === item.id ? ' active' : ''
                  }`}
                >
                  <span className="reader-toc-num">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="reader-sidebar-download">
            <p>Want an offline copy?</p>
            <a
              href={SITE_CONFIG.documents.pdf}
              download="SEEIA-Connect-Milestones.pdf"
              className="btn btn-primary btn-sm"
              style={{ width: '100%' }}
            >
              Download PDF
            </a>
            <a
              href={SITE_CONFIG.documents.docx}
              download="SEEIA-Connect-Milestones-Original.docx"
              className="btn btn-outline-dark btn-sm"
              style={{ width: '100%' }}
            >
              Download DOCX
            </a>
          </div>
        </aside>

        <article className="reader-article">
          {/* SECTION 1 */}
          <section id="who-we-are" className="reader-section">
            <p className="section-label">Section 01</p>
            <h2>Who We Are</h2>
            <p className="reader-lead">
              SEEIA Connect (Securing Economic and Entrepreneurial Initiatives in Africa) is an
              organisation birthed by African Diasporas to educate one another and bring to light
              the economic challenges and investment opportunities on the continent, and how we can
              bring about sustainable solutions to drive Africa’s economy forward.
            </p>
            <p>
              We believe the African diaspora carries shared values, capital, skills and networks
              that, when organised, can be channelled into building a better future for the
              continent.
            </p>

            <div className="reader-trio-grid">
              <div className="reader-card">
                <span className="reader-card-kicker">Mission</span>
                <p>
                  To educate and mobilise the African diaspora around the continent’s economic
                  challenges and investment opportunities, and to convert that awareness into
                  sustainable, locally anchored development solutions.
                </p>
              </div>
              <div className="reader-card">
                <span className="reader-card-kicker">Vision</span>
                <p>
                  A future in which the African diaspora is a structured, active force in securing
                  Africa’s economic and entrepreneurial potential, giving life to the continent’s
                  potential one initiative at a time.
                </p>
              </div>
              <div className="reader-card">
                <span className="reader-card-kicker">Guiding belief</span>
                <p>
                  Africa’s young population is the key to its sustainable development. Diaspora
                  capital, skill and solidarity, when organised, can be a driving force for that
                  growth.
                </p>
              </div>
            </div>

            <h3>Our four pillars</h3>
            <div className="reader-two-grid">
              {PILLARS.map((p) => (
                <div key={p.title} className="reader-pillar-card">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="reader-callout">
              <h4>Where we operate &amp; governance</h4>
              <p>
                Our headquarters is in Lagos (Oregun, Ikeja). Nigeria is our anchor country for
                programme delivery, farming skills acquisition and diaspora engagement. Ghana is our
                West African expansion market for diaspora investment education and business hub
                services. Kenya is our East African anchor market, extending the network’s reach and
                workforce placement services.
              </p>
              <p style={{ marginTop: '0.75rem' }}>
                SEEIA Connect was founded by <strong>Oladapo Owolabi</strong> and is guided by a
                Board of Trustees and an executive team.
              </p>
            </div>
          </section>

          {/* SECTION 2 */}
          <section id="empower" className="reader-section">
            <p className="section-label">Section 02</p>
            <h2>Our Flagship Project: SEEIA Empower 1.0</h2>

            <div className="reader-two-grid">
              <div className="reader-card">
                <span className="reader-card-kicker">The challenge</span>
                <p>
                  African youth face high unemployment and underemployment, driven by a skills
                  mismatch with market demand, limited access to startup capital, and weak links
                  between talent, markets and investment. At the same time, the African diaspora is
                  a significant but under-structured source of capital, expertise and networks.
                </p>
              </div>
              <div className="reader-card">
                <span className="reader-card-kicker">Our approach</span>
                <p>
                  If young people are equipped with market-relevant skills, connected to diaspora
                  networks, supported with access to capital, and integrated into high-growth
                  sectors such as the digital economy, agritech and green industries, they will move
                  into sustainable employment and entrepreneurship—driving job creation and
                  long-term economic growth.
                </p>
              </div>
            </div>

            <h3>Three pathways of change</h3>
            <div className="reader-table-wrap">
              <table className="reader-table">
                <thead>
                  <tr>
                    <th>Pathway</th>
                    <th>How it works</th>
                    <th>Expected outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {PATHWAYS.map((row) => (
                    <tr key={row.pathway}>
                      <td className="reader-td-strong">{row.pathway}</td>
                      <td>{row.how}</td>
                      <td>{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Targets: Empower 1.0 Cohort &amp; Three-Year Horizon (2026–2028)</h3>
            <div className="reader-callout reader-callout--accent">
              <p>
                <strong>Empower 1.0 Cohort:</strong> Training <strong>200 youths</strong> across
                Lagos &amp; Ibadan (Digital Entrepreneurship, Data &amp; Information Management,
                Green Tech / Solar) and funding <strong>5 startups</strong> (₦2,000,000 seed support
                each).
              </p>
            </div>

            <div className="reader-kpi-grid">
              {THREE_YEAR_TARGETS.map((t) => (
                <div key={t.label} className="reader-kpi-card">
                  <span className="reader-kpi-value">{t.metric}</span>
                  <span className="reader-kpi-label">{t.label}</span>
                </div>
              ))}
            </div>

            <p className="reader-muted-note">
              <strong>How it connects to the services below:</strong> The services in the next
              section are the tools that carry this work forward—structured mentorship, skills
              learning, transparent tracking for donors, and trusted professionals for diaspora
              projects.
            </p>
          </section>

          {/* SECTION 3 */}
          <section id="diaspora-services" className="reader-section">
            <p className="section-label">Section 03</p>
            <h2>How SEEIA Works with the Diaspora</h2>
            <p className="reader-lead">
              Alongside SEEIA Empower 1.0, SEEIA is developing services that let Africans at home
              and abroad build, learn and give with confidence and transparency.
            </p>

            {/* 3.1 SEEIA BUILD */}
            <div id="seeia-build" className="reader-subsection">
              <div className="reader-subsection-head">
                <span className="reader-sub-num">3.1</span>
                <h3>SEEIA Build</h3>
                <span className="status-badge">Phased introduction</span>
              </div>
              <blockquote className="reader-quote">
                Build back home with confidence, wherever you live.
              </blockquote>
              <p>
                SEEIA Build is a supervised building service for anyone who wants to build in
                Nigeria, especially Nigerians living abroad. It draws on SEEIA Workforce, our
                directory of vetted professionals, artisans and service providers. You choose from a
                pool of architects, engineers, quantity surveyors and builders. A SEEIA project
                manager supervises the work, you follow progress in the SEEIA app, and payments are
                tied to verified stages of work. SEEIA is the bridge between you and the
                professionals.
              </p>

              <h4>Why it exists</h4>
              <ul className="reader-bullets">
                <li>Distance makes regular site visits impossible.</li>
                <li>It is hard to know whether a builder is qualified and honest.</li>
                <li>Large upfront payments carry little link to the work actually done.</li>
                <li>Owners rarely see independent evidence of progress or quality.</li>
              </ul>

              <h4>How it works</h4>
              <ol className="reader-steps">
                {BUILD_STEPS.map((step, idx) => (
                  <li key={idx}>
                    <span className="reader-step-num">{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <h4>How your money is protected</h4>
              <p>
                Payments follow verified progress. An illustrative milestone schedule looks like
                this (exact figures are fixed per contract):
              </p>
              <div className="reader-schedule">
                {MILESTONE_SCHEDULE.map((m) => (
                  <div key={m.stage} className="reader-schedule-row">
                    <div className="reader-schedule-meta">
                      <span>{m.stage}</span>
                      <strong>{m.share}%</strong>
                    </div>
                    <div className="reader-schedule-track" aria-hidden="true">
                      <div className="reader-schedule-fill" style={{ width: `${m.share * 3}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p>
                The long-term aim is to hold funds in escrow with a licensed partner so a neutral
                third party releases funds only when agreed conditions are met. SEEIA itself does
                not hold client funds. During the pilot, owners pay professionals directly after the
                project manager verifies each stage.
              </p>

              <h4>The professionals you can choose from</h4>
              <ul className="reader-bullets">
                <li>
                  Professional registration confirmed with the relevant regulatory body (ARCON for
                  architects, COREN for engineers, QSRBN for quantity surveyors, CORBON for
                  builders).
                </li>
                <li>Verified identity and business registration.</li>
                <li>A portfolio of completed work and client references.</li>
                <li>
                  A signed SEEIA code of conduct covering quality, honesty, safety and fair dealing.
                </li>
                <li>
                  Ongoing performance review—professionals who fall below standard are suspended or
                  removed.
                </li>
              </ul>

              <div className="reader-callout">
                <strong>Professional directory:</strong> Vetted directory launching with the SEEIA
                Build pilot. Professionals are listed only after verification and consent.
              </div>

              <h4>Fees and transparency</h4>
              <p>
                SEEIA charges a threshold-based service fee starting from <strong>10%</strong> of
                the contract sum, with negotiable rates for larger projects. It is shown clearly
                before you sign and deducted at each milestone, so nothing is added later. The
                income funds supervision, the platform, and training for the professionals in the
                network.
              </p>

              <h4>What SEEIA Build does and does not do</h4>
              <ul className="reader-bullets">
                <li>
                  SEEIA supervises and verifies. The professionals you choose carry out the work
                  under your contract.
                </li>
                <li>
                  SEEIA begins once you have land. Verify title and ownership through an independent
                  lawyer and the land registry before committing funds.
                </li>
                <li>
                  You and your professionals remain responsible for building permits and approvals.
                  The project manager tracks them.
                </li>
                <li>No change to scope or cost happens without your written approval.</li>
                <li>
                  If a dispute arises, the project manager reviews first, then mediation. Only the
                  disputed amount is held.
                </li>
              </ul>
            </div>

            {/* 3.2 KÉKÒÓYÈ */}
            <div id="kekooye" className="reader-subsection">
              <div className="reader-subsection-head">
                <span className="reader-sub-num">3.2</span>
                <h3>Kékòóyè Learning Partnership</h3>
                <span className="status-badge">Finalising partnership</span>
              </div>
              <blockquote className="reader-quote">
                Kékòóyè means “learning to assimilate”: learn practical skills you can use straight
                away.
              </blockquote>
              <p>
                Kékòóyè is an online learning platform for adults, offering short, practical courses
                in IT and vocational skills. SEEIA is collaborating with Kékòóyè for an initial
                period so that learners in our network can start building practical skills straight
                away—while we learn from real learners which skills, formats and pathways work best
                before designing our own curriculum.
              </p>

              <div className="reader-two-grid">
                <div className="reader-card">
                  <span className="reader-card-kicker">Who it is for</span>
                  <ul className="reader-bullets compact">
                    <li>Working professionals upskilling without leaving their job.</li>
                    <li>Job seekers and career changers building in-demand skills.</li>
                    <li>Entrepreneurs and artisans growing their craft or business.</li>
                  </ul>
                </div>
                <div className="reader-card">
                  <span className="reader-card-kicker">How to take part</span>
                  <ul className="reader-bullets compact">
                    <li>Sign up through the Kékòóyè link on the SEEIA website.</li>
                    <li>Browse the courses and choose one.</li>
                    <li>Complete lessons and practical tasks at your own pace.</li>
                    <li>Apply what you learn at work, in business or in your next job.</li>
                  </ul>
                </div>
              </div>

              <h4>Our longer-term goal: a SEEIA-owned adult curriculum</h4>
              <p>
                SEEIA will develop its own curated curriculum for adults—designed with industry
                practitioners and diaspora experts around clear competencies and real-world
                outcomes:
              </p>
              <ol className="reader-steps">
                <li>
                  <span className="reader-step-num">1</span>
                  <span>
                    <strong>Collaborate &amp; learn:</strong> Run the Kékòóyè collaboration, track
                    enrolment, completion and feedback, and identify skills in greatest demand.
                  </span>
                </li>
                <li>
                  <span className="reader-step-num">2</span>
                  <span>
                    <strong>Design:</strong> Set the curriculum framework, learning outcomes,
                    assessment method, quality standards and certification with expert advisers.
                  </span>
                </li>
                <li>
                  <span className="reader-step-num">3</span>
                  <span>
                    <strong>Build &amp; pilot:</strong> Develop the first SEEIA courses and test
                    them with a pilot cohort.
                  </span>
                </li>
                <li>
                  <span className="reader-step-num">4</span>
                  <span>
                    <strong>Launch:</strong> Release the curriculum under SEEIA’s own name and move
                    learners across from the collaboration as agreed.
                  </span>
                </li>
              </ol>
            </div>

            {/* 3.3 DONOR DASHBOARD */}
            <div id="donor-dashboard" className="reader-subsection">
              <div className="reader-subsection-head">
                <span className="reader-sub-num">3.3</span>
                <h3>SEEIA Donor Dashboard</h3>
                <span className="status-badge">Live platform</span>
              </div>
              <blockquote className="reader-quote">
                See where your support goes and what it achieves, in real time.
              </blockquote>
              <p>
                Donors and partners should not have to wait for an annual report to know what their
                contribution has done. The SEEIA Deliverables Dashboard for Sponsorships, Donations
                and Grants lets individual diaspora supporters, foundations, corporate partners and
                sponsors track fund allocation, programme outcomes and impact metrics in real time.
              </p>

              <div className="reader-two-grid">
                <div className="reader-card">
                  <span className="reader-card-kicker">What you can see</span>
                  <ul className="reader-bullets compact">
                    <li>
                      <strong>Funding:</strong> Contributions, allocation and spend.
                    </li>
                    <li>
                      <strong>Progress:</strong> Status and milestones per programme.
                    </li>
                    <li>
                      <strong>Results:</strong> Youth trained, startups funded, jobs &amp;
                      mentorship.
                    </li>
                    <li>
                      <strong>Stories &amp; evidence:</strong> Field photos, updates and case
                      studies.
                    </li>
                    <li>
                      <strong>Reports:</strong> Downloadable progress reports, receipts &amp;
                      summaries.
                    </li>
                  </ul>
                </div>
                <div className="reader-card">
                  <span className="reader-card-kicker">Our commitments</span>
                  <ul className="reader-bullets compact">
                    <li>
                      <strong>Accuracy:</strong> Updates reviewed by the programme team before
                      posting.
                    </li>
                    <li>
                      <strong>Timeliness:</strong> Data refreshed at least monthly.
                    </li>
                    <li>
                      <strong>Privacy:</strong> Donor data protected under Nigeria’s data protection
                      law.
                    </li>
                    <li>
                      <strong>Accountability:</strong> Financial summaries consistent with SEEIA’s
                      accounts.
                    </li>
                  </ul>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <a
                  href={SITE_CONFIG.links.contribute}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Open Donor Dashboard (dashboard.seeia.org)
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 4 */}
          <section id="sdgs" className="reader-section">
            <p className="section-label">Section 04</p>
            <h2>Our Contribution to the Sustainable Development Goals</h2>
            <p>
              SEEIA’s work contributes directly to the United Nations Sustainable Development Goals:
            </p>
            <div className="reader-sdg-list">
              {SDG_ROWS.map((row) => (
                <div key={row.programme} className="reader-sdg-card">
                  <div className="reader-sdg-head">
                    <h4>{row.programme}</h4>
                    <div className="reader-sdg-badges">
                      {row.goals.map((g) => (
                        <span key={g} className="reader-sdg-badge">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p>{row.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5 */}
          <section id="support-us" className="reader-section">
            <p className="section-label">Section 05</p>
            <h2>How You Can Support</h2>
            <p className="reader-lead">
              Volunteer, partner, invest or donate—there is a place for you whether you live in
              Lagos, London or Toronto.
            </p>

            <div className="reader-two-grid">
              {SUPPORT_WAYS.map((way) => (
                <div key={way.title} className="reader-pillar-card">
                  <h4>{way.title}</h4>
                  <p>{way.desc}</p>
                </div>
              ))}
            </div>

            <div className="reader-contact-box">
              <h3>Get in touch</h3>
              <dl className="reader-contact-grid">
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href="tel:+2348067892080">+234 806 789 2080</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:hello@seeia.org">hello@seeia.org</a>
                  </dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>No 11, Adenugba Street, Oregun, Ikeja, Lagos</dd>
                </div>
                <div>
                  <dt>Websites</dt>
                  <dd>
                    <a href="https://seeia.org" target="_blank" rel="noopener noreferrer">
                      seeia.org
                    </a>{' '}
                    ·{' '}
                    <a
                      href="https://seeiabusinesshub.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      seeiabusinesshub.com
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="reader-closing-quote">
                “Together, we can build a stronger Africa: one project, one skill and one connection
                at a time.”
              </p>

              <div className="reader-bottom-actions">
                <a
                  href={SITE_CONFIG.documents.pdf}
                  download="SEEIA-Connect-Milestones.pdf"
                  className="btn btn-primary"
                >
                  Download PDF copy
                </a>
                <a
                  href={SITE_CONFIG.documents.docx}
                  download="SEEIA-Connect-Milestones-Original.docx"
                  className="btn btn-outline-light"
                >
                  Download original DOCX
                </a>
                <button type="button" onClick={onBack} className="btn btn-outline-light">
                  ← Back to overview
                </button>
              </div>
            </div>
          </section>
        </article>
      </main>
    </div>
  )
}
