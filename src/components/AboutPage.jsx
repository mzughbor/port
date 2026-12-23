import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import portfolio from '../data/portfolioData.json'

const { profile, skills } = portfolio
const baseUrl = import.meta.env.BASE_URL
const aboutPhotoPath = profile.aboutImage ?? profile.image
const aboutPhoto = `${baseUrl}${aboutPhotoPath.replace(/^\//, '')}`

const focusAreas = [
    'Product-minded interfaces with React and Next.js',
    'Django and Node.js APIs built for real production traffic',
    'Linux deployment workflows and dependable releases',
    'Clear communication from requirements through launch',
]

export default function AboutPage() {
    const [showBackHome, setShowBackHome] = useState(false)

    useEffect(() => {
        const onScroll = () => setShowBackHome(window.scrollY > 64)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <div className="about-page min-h-screen">
            <Navbar homePath={baseUrl} />
            <div
                className={`about-page-back ${showBackHome ? 'about-page-back-visible' : ''}`}
                aria-hidden={!showBackHome}
            >
                <a
                    href={baseUrl}
                    tabIndex={showBackHome ? 0 : -1}
                    className="about-page-back-label section-meta text-sm font-semibold leading-snug sm:text-[0.9375rem]"
                >
                    <span aria-hidden="true">←</span>
                    Back to home
                </a>
            </div>
            <main className="w-full">
                <section
                    id="about-hero"
                    className="about-page-hero scroll-mt-28 px-6 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-36"
                >
                    <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
                        <div>
                            <span className="about-page-pill mb-5 inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-semibold uppercase tracking-wide">
                                About
                            </span>
                            <h1 className="hero-title mb-5 text-[#111827]">{profile.name}</h1>
                            <p className="section-copy mb-5 max-w-[500px] text-[var(--about-muted)]">
                                {profile.title} based in {profile.location}. I build web products with many years of
                                experience across the stack — from interface design systems to APIs and production servers.
                            </p>
                            <p className="section-meta max-w-[500px] text-[#6b7280]">{profile.tagline}</p>
                        </div>
                        <div className="about-page-photo relative min-h-[280px] w-full overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#f8fafc] lg:aspect-square lg:min-h-[420px]">
                            <img
                                src={aboutPhoto}
                                alt={profile.name}
                                width={800}
                                height={800}
                                className="h-full w-full object-cover object-center"
                            />
                        </div>
                    </div>
                </section>

                <section className="border-t border-[#e5e7eb] bg-[#fafafa] px-6 py-16 sm:px-8 lg:px-10">
                    <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-12 xl:gap-16">
                        <article className="min-w-0">
                            <h2 className="section-title text-[#111827]">What I do</h2>
                            <div className="section-copy mt-6 space-y-5 text-[var(--about-muted)]">
                                <p>
                                    I am a full-stack software engineer with many years of experience building, deploying,
                                    and supporting web applications for businesses and product teams.
                                </p>
                                <p>
                                    I recently completed a full-stack role at{' '}
                                    <a
                                        className="about-page-link"
                                        href="https://falconofcodes.com/"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Falcon of Codes
                                    </a>
                                    , where I developed React and Next.js applications, built Django features and APIs, and managed Linux deployment workflows through December 2026. I am now open to new projects and collaborations.
                                </p>
                                <p>
                                    Earlier, I delivered freelance Django and WordPress work end to end — from client requirements through deployment and ongoing support — turning business needs into practical technical solutions.
                                </p>
                            </div>
                        </article>

                        <aside className="about-page-aside about-page-card rounded-2xl p-5 sm:max-w-[17.5rem] sm:p-6 lg:sticky lg:top-24">
                            <h2 className="about-page-aside-title font-display text-[#111827]">How I work</h2>
                            <ul className="about-page-aside-list section-copy mt-5 space-y-3 text-[var(--about-muted)]">
                                {focusAreas.map((item) => (
                                    <li key={item} className="flex gap-3">
                                        <span className="about-page-list-marker mt-2 size-2 shrink-0 rounded-full" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    </div>
                </section>

                <section className="border-t border-[#e5e7eb] bg-white px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
                    <div className="mx-auto max-w-[1200px]">
                        <header className="max-w-2xl">
                            <h2 className="section-title text-[#111827]">Core stack</h2>
                            <p className="section-copy mt-4 text-[var(--about-muted)] sm:mt-6">
                                A practical set of tools I use to ship maintainable products.
                            </p>
                        </header>

                        <div className="mt-10 grid gap-10 sm:mt-12 md:grid-cols-2 md:gap-x-14 md:gap-y-12 lg:max-w-4xl">
                            <div>
                                <h3 className="about-page-stack-label border-b border-[#e5e7eb] pb-3 text-[#111827]">
                                    {skills[1].category}
                                </h3>
                                <ul className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                                    {skills[1].items.map((item) => (
                                        <li key={item} className="about-page-chip about-page-stack-chip rounded-full font-medium">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="about-page-stack-label border-b border-[#e5e7eb] pb-3 text-[#111827]">
                                    {skills[2].category}
                                </h3>
                                <ul className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                                    {skills[2].items.map((item) => (
                                        <li key={item} className="about-page-chip about-page-stack-chip rounded-full font-medium">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <nav
                            aria-label="Profile links"
                            className="section-copy mt-12 flex flex-col gap-3 border-t border-[#e5e7eb] pt-8 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3 lg:max-w-4xl"
                        >
                            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="about-page-link">
                                LinkedIn
                            </a>
                            <a href={profile.github} target="_blank" rel="noreferrer" className="about-page-link">
                                GitHub
                            </a>
                            <a
                                href={`${baseUrl}mzughbor/Updated-mzughbor-Resume.docx.pdf`}
                                download="Mahmoud-Zughbor-Resume.pdf"
                                className="about-page-link"
                            >
                                Download resume
                            </a>
                            <a href={`${baseUrl}#contact`} className="about-page-link">
                                Get in touch{' '}
                                <span className="site-link-arrows" aria-hidden="true">
                                    &gt;&gt;
                                </span>
                            </a>
                        </nav>
                    </div>
                </section>
            </main>
            <footer className="bg-[var(--palette-gray-soft)] px-6 pb-8 pt-5 text-center text-sm text-[var(--text-muted)]">
                © {new Date().getFullYear()} Mahmoud Zughbor · mzughbor
            </footer>
        </div>
    )
}