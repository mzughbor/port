import { useCallback, useEffect, useState } from 'react'
import Navbar from './Navbar'

function ScreenshotTrigger({ screenshot, baseUrl, onOpen, fetchPriority, loading }) {
    return (
        <button
            type="button"
            className="case-study-shot-trigger"
            onClick={() => onOpen(screenshot)}
            aria-label={`View full size: ${screenshot.caption}`}
        >
            <img
                src={`${baseUrl}${screenshot.src}`}
                alt={screenshot.alt}
                width={1366}
                height={768}
                fetchPriority={fetchPriority}
                loading={loading}
                decoding="async"
                className="aspect-video w-full object-cover object-top"
            />
        </button>
    )
}

export default function ProjectDetail({ project }) {
    const detail = project.caseStudy
    const baseUrl = import.meta.env.BASE_URL
    const heroScreenshot = detail.screenshots[0]
    const stackLabel = project.techStack?.slice(0, 3).join(' · ') ?? ''
    const [activeShot, setActiveShot] = useState(null)

    const openShot = useCallback((shot) => setActiveShot(shot), [])
    const closeLightbox = useCallback(() => setActiveShot(null), [])

    const activeIndex = activeShot
        ? detail.screenshots.findIndex((item) => item.src === activeShot.src)
        : -1

    const showPrev = useCallback(() => {
        if (activeIndex <= 0) return
        setActiveShot(detail.screenshots[activeIndex - 1])
    }, [activeIndex, detail.screenshots])

    const showNext = useCallback(() => {
        if (activeIndex < 0 || activeIndex >= detail.screenshots.length - 1) return
        setActiveShot(detail.screenshots[activeIndex + 1])
    }, [activeIndex, detail.screenshots])

    useEffect(() => {
        if (!activeShot) return undefined

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const onKeyDown = (event) => {
            if (event.key === 'Escape') closeLightbox()
            if (event.key === 'ArrowLeft') showPrev()
            if (event.key === 'ArrowRight') showNext()
        }

        window.addEventListener('keydown', onKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [activeShot, closeLightbox, showNext, showPrev])

    return (
        <div className="case-study min-h-screen bg-white text-[#111827]">
            <Navbar homePath={baseUrl} />
            <main className="w-full pt-20">
                <section className="px-6 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10">
                    <div className="mx-auto max-w-[1200px]">
                        <a href={`${baseUrl}#projects`} className="site-link section-meta inline-flex items-center gap-2">
                            <span aria-hidden="true">←</span> All projects
                        </a>
                        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                            <div className="max-w-2xl">
                                <span className="home-pill section-eyebrow inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                                    Case study · {detail.year}
                                </span>
                                <h1 className="hero-title mt-5 text-[#111827]">{detail.title}</h1>
                                <p className="section-copy mt-5 text-[var(--text-muted)]">{detail.headline}</p>
                                <div className="section-meta mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <a href={project.demoLink} target="_blank" rel="noreferrer" className="site-link">
                                        Open live demo ↗
                                    </a>
                                    <a href={project.repositoryLink} target="_blank" rel="noreferrer" className="site-link">
                                        View source code ↗
                                    </a>
                                </div>
                            </div>
                            <figure className="overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#f8fafc] shadow-[0_12px_40px_rgb(17_24_39_/_0.06)]">
                                <ScreenshotTrigger
                                    screenshot={heroScreenshot}
                                    baseUrl={baseUrl}
                                    onOpen={openShot}
                                    fetchPriority="high"
                                />
                                <figcaption className="section-meta border-t border-[#e5e7eb] px-4 py-3 text-[#6b7280] sm:px-5">
                                    {heroScreenshot.caption}
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                <section className="border-t border-[#e5e7eb] bg-[#fafafa] px-6 py-14 sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto max-w-[1200px]">
                        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
                            <div className="md:sticky md:top-24 md:self-start">
                                <p className="section-eyebrow text-[#6b7280]">Project overview</p>
                                <h2 className="section-title mt-3 text-[#111827]">Built around a real service workflow</h2>
                            </div>
                            <div className="section-copy space-y-5 text-[var(--text-muted)]">
                                <p>{detail.summary}</p>
                                <p>{detail.overview}</p>
                                {project.originalConceptLink && (
                                    <p>
                                        The starting point was a responsive{' '}
                                        <a
                                            href={project.originalConceptLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="site-link"
                                        >
                                            OmniFood-inspired frontend concept
                                        </a>
                                        ; this project extended it into a data-backed platform.
                                    </p>
                                )}
                            </div>
                        </div>
                        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#e5e7eb] pt-8 sm:grid-cols-3">
                            <div>
                                <dt className="section-eyebrow text-[var(--text-subtle)]">My role</dt>
                                <dd className="section-meta mt-2 font-semibold text-[#111827]">{detail.role}</dd>
                            </div>
                            <div>
                                <dt className="section-eyebrow text-[var(--text-subtle)]">Year</dt>
                                <dd className="section-meta mt-2 font-semibold text-[#111827]">{detail.year}</dd>
                            </div>
                            <div className="col-span-2 sm:col-span-1">
                                <dt className="section-eyebrow text-[var(--text-subtle)]">Stack</dt>
                                <dd className="section-meta mt-2 font-semibold text-[#111827]">{stackLabel}</dd>
                            </div>
                        </dl>
                    </div>
                </section>

                <section className="px-6 py-14 sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
                        <div>
                            <p className="section-eyebrow text-[#6b7280]">The problem</p>
                            <h2 className="section-title mt-3 text-[#111827]">One order, several teams</h2>
                        </div>
                        <div className="section-copy space-y-5 text-[var(--text-muted)]">
                            <p>{detail.challenge}</p>
                            <p>{detail.approach}</p>
                        </div>
                    </div>
                </section>

                <section className="border-t border-[#e5e7eb] bg-[#fafafa] px-6 py-14 sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto max-w-[1200px]">
                        <p className="section-eyebrow text-[#6b7280]">How it works</p>
                        <h2 className="section-title mt-3 max-w-2xl text-[#111827]">A clear handoff at every step</h2>
                        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {detail.workflow.map((stage) => (
                                <li key={stage.step} className="case-study-step rounded-2xl border border-[#e5e7eb] bg-white p-5">
                                    <p className="section-eyebrow text-[var(--text-subtle)]">{stage.step}</p>
                                    <h3 className="mt-3 text-lg font-semibold text-[#111827]">{stage.title}</h3>
                                    <p className="section-meta mt-2 text-[var(--text-muted)]">{stage.description}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="border-t border-[#e5e7eb] bg-white px-6 py-14 sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
                        <div>
                            <p className="section-eyebrow text-[#6b7280]">What it includes</p>
                            <h2 className="section-title mt-3 text-[#111827]">Product capabilities</h2>
                        </div>
                        <ul className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
                            {detail.features.map((feature, index) => (
                                <li
                                    key={feature}
                                    className="grid grid-cols-[2.75rem_1fr] gap-3 py-4 text-[var(--text-muted)] sm:py-5"
                                >
                                    <span className="section-meta font-semibold tabular-nums text-[var(--text-subtle)]">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="section-copy">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="border-y border-[#e5e7eb] bg-[#f8fafc] px-6 py-14 sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto max-w-[1200px]">
                        <p className="section-eyebrow text-[#6b7280]">Interface snapshots</p>
                        <h2 className="section-title mt-3 text-[#111827]">The platform in use</h2>
                        <p className="section-meta mt-3 text-[#6b7280]">Tap any screenshot to view it full screen.</p>
                        <div className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10">
                            {detail.screenshots.slice(1).map((screenshot) => (
                                <figure key={screenshot.src} className="min-w-0">
                                    <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_8px_24px_rgb(17_24_39_/_0.05)]">
                                        <ScreenshotTrigger
                                            screenshot={screenshot}
                                            baseUrl={baseUrl}
                                            onOpen={openShot}
                                            loading="lazy"
                                        />
                                    </div>
                                    <figcaption className="section-meta mt-3 font-medium text-[#6b7280]">
                                        {screenshot.caption}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-[var(--site-dark)] px-6 py-14 text-white sm:px-8 sm:py-16 lg:px-10">
                    <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <p className="section-eyebrow text-[var(--text-subtle)]">Explore the project</p>
                            <h2 className="section-title mt-3 text-white">See the running platform and implementation</h2>
                        </div>
                        <div className="section-meta flex flex-wrap gap-x-6 gap-y-2">
                            <a href={project.demoLink} target="_blank" rel="noreferrer" className="site-link">
                                Live demo ↗
                            </a>
                            <a href={project.repositoryLink} target="_blank" rel="noreferrer" className="site-link">
                                GitHub ↗
                            </a>
                            <a href={`${baseUrl}#projects`} className="site-link">
                                All projects
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="bg-[var(--palette-gray-soft)] px-6 pb-8 pt-5 text-center text-sm text-[var(--text-muted)]">
                © {new Date().getFullYear()} Mahmoud Zughbor ·{' '}
                <a href={`${baseUrl}#projects`} className="site-link text-sm">
                    Back to projects
                </a>
            </footer>

            {activeShot && (
                <div
                    className="case-study-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeShot.caption}
                    onClick={closeLightbox}
                >
                    <div className="case-study-lightbox-toolbar">
                        <button type="button" className="case-study-lightbox-close" onClick={closeLightbox}>
                            Close
                        </button>
                    </div>
                    {activeIndex > 0 && (
                        <button
                            type="button"
                            className="case-study-lightbox-nav case-study-lightbox-nav-prev"
                            aria-label="Previous screenshot"
                            onClick={(event) => {
                                event.stopPropagation()
                                showPrev()
                            }}
                        >
                            ‹
                        </button>
                    )}
                    {activeIndex < detail.screenshots.length - 1 && (
                        <button
                            type="button"
                            className="case-study-lightbox-nav case-study-lightbox-nav-next"
                            aria-label="Next screenshot"
                            onClick={(event) => {
                                event.stopPropagation()
                                showNext()
                            }}
                        >
                            ›
                        </button>
                    )}
                    <div
                        className="case-study-lightbox-stage"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <img
                            src={`${baseUrl}${activeShot.src}`}
                            alt={activeShot.alt}
                            width={1366}
                            height={768}
                            className="case-study-lightbox-image"
                        />
                    </div>
                    <p className="case-study-lightbox-caption" onClick={(event) => event.stopPropagation()}>
                        {activeShot.caption}
                    </p>
                </div>
            )}
        </div>
    )
}