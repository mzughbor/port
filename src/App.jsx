import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import ScrollSectionReveal from './components/ScrollSectionReveal';
import AboutPage from './components/AboutPage';
import ProjectDetail from './components/ProjectDetail';
import portfolio from './data/portfolioData.json';

const { profile, skills, experience, projects, education } = portfolio;
export default function App({ projectSlug, aboutPage = false }) {
  if (aboutPage) return <AboutPage />;

  if (projectSlug) {
    const project = projects.find((item) => item.slug === projectSlug && item.caseStudy);

    if (project) return <ProjectDetail project={project} />;

    return (
      <div className="min-h-screen bg-[var(--palette-gray-soft)] px-6 pt-32 text-[#202124]">
        <Navbar homePath={import.meta.env.BASE_URL} />
        <main className="mx-auto max-w-3xl">
          <h1 className="section-title">Project not found</h1>
          <a href={`${import.meta.env.BASE_URL}#projects`} className="site-link section-meta mt-4 inline-block">Return to projects</a>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white text-slate-900">
      <Navbar />
      <main className="w-full">
        <Hero />
        <ScrollSectionReveal id="about" className="site-section-x scroll-mt-28 border-y border-[#e5e7eb] bg-white py-14 sm:py-16">
          <div className="site-container flex flex-col items-stretch justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <span className="home-pill section-eyebrow inline-block rounded-full px-3.5 py-1.5">
                About me
              </span>
              <h2 className="section-title mt-4 text-[#111827]">The story behind the work</h2>
              <p className="section-copy mt-3 max-w-2xl">
                Many years building full-stack products — interfaces, APIs, and production systems — with a focus on clarity and dependable delivery.
              </p>
            </div>
            <a
              href={`${import.meta.env.BASE_URL}about/`}
              className="site-link inline-flex shrink-0 items-center gap-1.5 text-sm sm:text-base"
            >
              Read the full about page
              <span className="site-link-arrows" aria-hidden="true">
                &gt;&gt;
              </span>
            </a>
          </div>
        </ScrollSectionReveal>

        <ScrollSectionReveal id="services" skeletonTall skeletonOnDark className="site-band-dark site-section-x scroll-mt-28 bg-[var(--site-dark)] py-20 sm:py-24">
          <div className="site-container">
            <div className="site-section-block">
              <p className="section-eyebrow">Capabilities</p>
              <h2 className="section-title mt-3 text-white">From product UI to production server</h2>
              <p className="section-copy mt-4 max-w-2xl">
                A practical toolkit for building product interfaces, backend services, and production systems.
              </p>
            </div>
            <div className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
              {skills.map((group) => (
                <section key={group.category} className="border-t border-[var(--site-line-on-dark)] py-5">
                  <h3 className="section-eyebrow text-sm">{group.category}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label={group.category}>
                    {group.items.map((skill) => (
                      <li key={skill} className="rounded-full border border-[var(--site-line-on-dark)] bg-[var(--site-dark-surface)] px-3 py-1.5 text-sm text-white sm:text-[0.9375rem]">{skill}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </ScrollSectionReveal>

        <ScrollSectionReveal id="resume" skeletonTall className="site-section-x scroll-mt-28 border-y border-[#e5e7eb] bg-white py-20 sm:py-24">
          <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-12 xl:gap-16">
            <article className="site-section-block min-w-0">
              <span className="section-eyebrow home-pill mb-4 inline-block rounded-full px-3.5 py-1.5">
                Experience
              </span>
              <h2 className="section-title text-[#111827]">Work history</h2>
              <div className="mt-8">
                {experience.map((job) => (
                  <article key={`${job.company}-${job.period}`} className="border-t border-[#e5e7eb] py-6 first:border-t-0 first:pt-0">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="text-base font-semibold text-[#111827] sm:text-lg">{job.role}</h3>
                      <p className="section-meta shrink-0">{job.period}</p>
                    </div>
                    <p className="section-meta mt-1 font-medium">
                      {job.url ? (
                        <a className="site-link font-semibold" href={job.url} target="_blank" rel="noreferrer">{job.company}</a>
                      ) : job.company}
                      <span className="font-normal"> · {job.location}</span>
                    </p>
                    <ul className="section-copy mt-4 list-disc space-y-2 pl-5 marker:text-[var(--text-subtle)]">
                      {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </article>

            <aside className="about-page-aside about-page-card site-section-block w-full rounded-2xl p-5 sm:max-w-[17.5rem] sm:p-6 lg:sticky lg:top-24">
              <span className="section-eyebrow home-pill mb-4 inline-block rounded-full px-3.5 py-1.5">
                Education
              </span>
              <h2 className="about-page-aside-title font-display text-[#111827]">Studies</h2>
              <div className="about-page-aside-list section-copy mt-5 space-y-6">
                {education.map((item) => (
                  <article key={item.institution} className="border-t border-[#e5e7eb] pt-5 first:border-t-0 first:pt-0">
                    <h3 className="text-base font-semibold text-[#111827]">{item.qualification}</h3>
                    <p className="section-meta mt-2 font-medium text-[#111827]">{item.institution}</p>
                    <p className="section-meta mt-1">{item.location} · {item.period}</p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </ScrollSectionReveal>

        <ProjectsSection />

        <ContactSection profile={profile} />
      </main>
      <footer className="bg-[var(--palette-gray-soft)] px-6 pb-8 pt-5 text-center text-sm text-[var(--text-muted)]">
        © {new Date().getFullYear()} Mahmoud Zughbor · mzughbor
      </footer>
    </div>
  );
}