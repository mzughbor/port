import { useCallback, useEffect, useRef, useState } from 'react'
import portfolio from '../data/portfolioData.json'
import ProjectCard from './ProjectCard'
import ScrollSectionReveal from './ScrollSectionReveal'

const { projects } = portfolio
const DRAG_CLICK_THRESHOLD_PX = 10

function isInteractiveTarget(target) {
    return target instanceof Element && Boolean(target.closest('a, button, input, textarea, select, label'))
}

export default function ProjectsSection() {
    const trackRef = useRef(null)
    const dragRef = useRef({
        active: false,
        dragging: false,
        startX: 0,
        startY: 0,
        scrollLeft: 0,
        suppressClick: false,
        pointerId: null,
    })
    const [scrollHints, setScrollHints] = useState({ left: false, right: false })

    const updateScrollHints = useCallback(() => {
        const track = trackRef.current
        if (!track) return

        const maxScroll = track.scrollWidth - track.clientWidth
        setScrollHints({
            left: track.scrollLeft > 8,
            right: maxScroll - track.scrollLeft > 8,
        })
    }, [])

    useEffect(() => {
        const track = trackRef.current
        if (!track) return undefined

        updateScrollHints()
        track.addEventListener('scroll', updateScrollHints, { passive: true })
        window.addEventListener('resize', updateScrollHints)

        return () => {
            track.removeEventListener('scroll', updateScrollHints)
            window.removeEventListener('resize', updateScrollHints)
        }
    }, [updateScrollHints])

    const endDrag = useCallback((event) => {
        const track = trackRef.current
        if (!track || !dragRef.current.active) return

        const wasDragging = dragRef.current.dragging
        dragRef.current.active = false
        dragRef.current.dragging = false
        dragRef.current.suppressClick = wasDragging
        dragRef.current.pointerId = null

        track.classList.remove('projects-slider-track--dragging', 'cursor-grabbing')
        track.classList.add('cursor-grab')

        const pointerId = event.pointerId
        if (pointerId !== undefined && track.hasPointerCapture(pointerId)) {
            track.releasePointerCapture(pointerId)
        }
    }, [])

    const onPointerDown = (event) => {
        if (event.button !== 0) return
        if (isInteractiveTarget(event.target)) return

        const track = trackRef.current
        if (!track) return

        dragRef.current = {
            active: true,
            dragging: false,
            startX: event.clientX,
            startY: event.clientY,
            scrollLeft: track.scrollLeft,
            suppressClick: false,
            pointerId: event.pointerId,
        }
    }

    const onPointerMove = (event) => {
        const track = trackRef.current
        if (!track || !dragRef.current.active) return

        const deltaX = event.clientX - dragRef.current.startX
        const deltaY = event.clientY - dragRef.current.startY

        if (!dragRef.current.dragging) {
            if (Math.abs(deltaX) < DRAG_CLICK_THRESHOLD_PX) return
            if (Math.abs(deltaX) <= Math.abs(deltaY)) return

            dragRef.current.dragging = true
            track.setPointerCapture(event.pointerId)
            track.classList.remove('cursor-grab')
            track.classList.add('cursor-grabbing', 'projects-slider-track--dragging')
        }

        event.preventDefault()
        track.scrollLeft = dragRef.current.scrollLeft - deltaX
    }

    const onClickCapture = (event) => {
        if (dragRef.current.suppressClick) {
            event.preventDefault()
            event.stopPropagation()
            dragRef.current.suppressClick = false
        }
    }

    const scrollProjects = useCallback((direction) => {
        const track = trackRef.current
        if (!track) return

        const step = Math.max(track.clientWidth * 0.82, 300)
        track.scrollBy({ left: direction * step, behavior: 'smooth' })
    }, [])

    return (
        <ScrollSectionReveal
            id="projects"
            skeletonTall
            className="site-section-x scroll-mt-28 border-y border-[#e5e7eb] bg-[#f8fafc] py-16 lg:py-24"
        >
            <div className="site-container">
                <header className="site-section-block mb-14">
                    <span className="section-eyebrow home-pill mb-4 inline-block rounded-full px-3.5 py-1.5">
                        Selected Work
                    </span>
                    <h2 className="section-title mb-3.5 text-[#111827]">
                        Projects built for clarity and reliability.
                    </h2>
                    <p className="section-copy">
                        A closer look at web applications and product interfaces I&apos;ve designed and engineered.
                    </p>
                </header>

                <div className="projects-slider group/slider relative">
                    <button
                        type="button"
                        aria-label="Scroll projects left"
                        disabled={!scrollHints.left}
                        onClick={() => scrollProjects(-1)}
                        className={`projects-slider-hint projects-slider-hint-left absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 border-0 bg-transparent p-0 lg:block ${
                            scrollHints.left
                                ? 'pointer-events-auto opacity-0 transition-opacity duration-200 group-hover/slider:opacity-100'
                                : 'pointer-events-none opacity-0'
                        }`}
                    >
                        <span className="inline-flex size-10 items-center justify-center rounded-full border border-[#e5e7eb] bg-white/90 text-[#111827] shadow-sm backdrop-blur-sm">
                            <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </button>
                    <button
                        type="button"
                        aria-label="Scroll projects right"
                        disabled={!scrollHints.right}
                        onClick={() => scrollProjects(1)}
                        className={`projects-slider-hint projects-slider-hint-right absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 border-0 bg-transparent p-0 lg:block ${
                            scrollHints.right
                                ? 'pointer-events-auto opacity-0 transition-opacity duration-200 group-hover/slider:opacity-100'
                                : 'pointer-events-none opacity-0'
                        }`}
                    >
                        <span className="inline-flex size-10 items-center justify-center rounded-full border border-[#e5e7eb] bg-white/90 text-[#111827] shadow-sm backdrop-blur-sm">
                            <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </button>

                    <div
                        ref={trackRef}
                        role="region"
                        aria-label="Project carousel. Drag horizontally to explore more work."
                        tabIndex={0}
                        className="projects-slider-track flex cursor-grab items-stretch gap-6 overflow-x-auto scroll-smooth pb-2 pt-1 touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden"
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        onLostPointerCapture={endDrag}
                        onClickCapture={onClickCapture}
                    >
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="flex shrink-0 basis-[min(88vw,360px)] self-stretch sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4rem)/3)]"
                            >
                                <ProjectCard project={project} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ScrollSectionReveal>
    )
}