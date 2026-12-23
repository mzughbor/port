import { useEffect, useRef, useState } from 'react'
import { markSectionRevealed, shouldSkipSectionReveal } from '../utils/sectionRevealCache'

const LOAD_MS = 1200

function isCachedReveal(sectionId) {
    return Boolean(sectionId && typeof window !== 'undefined' && shouldSkipSectionReveal(sectionId))
}

function SectionSkeleton({ tall = false }) {
    return (
        <div className="section-skeleton" aria-hidden="true">
            <div className="section-skeleton-line section-skeleton-line-sm" />
            <div className="section-skeleton-line section-skeleton-line-lg" />
            <div className="section-skeleton-line section-skeleton-line-md" />
            {tall && (
                <>
                    <div className="section-skeleton-line section-skeleton-line-md" />
                    <div className="section-skeleton-line section-skeleton-line-sm" />
                </>
            )}
        </div>
    )
}

export default function ScrollSectionReveal({
    as: Tag = 'section',
    children,
    className = '',
    skeletonTall = false,
    skeletonOnDark = false,
    id,
    ...rest
}) {
    const rootRef = useRef(null)
    const [phase, setPhase] = useState('ready')
    const revealedRef = useRef(isCachedReveal(id))

    useEffect(() => {
        const root = rootRef.current
        if (!root || revealedRef.current) return undefined

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) {
            revealedRef.current = true
            if (id) markSectionRevealed(id)
            requestAnimationFrame(() => setPhase('ready'))
            return undefined
        }

        document.documentElement.classList.add('section-reveal-enabled')

        let cancelled = false
        let loadTimer

        const beginLoad = () => {
            if (revealedRef.current) return
            revealedRef.current = true
            if (id) markSectionRevealed(id)
            setPhase('loading')
            loadTimer = window.setTimeout(() => {
                if (!cancelled) setPhase('ready')
            }, LOAD_MS)
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    beginLoad()
                    observer.disconnect()
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
        )

        const rect = root.getBoundingClientRect()
        const inView = rect.top < window.innerHeight * 0.88 && rect.bottom > 0
        requestAnimationFrame(() => {
            if (inView) {
                beginLoad()
            } else {
                setPhase('hidden')
                observer.observe(root)
            }
        })

        return () => {
            cancelled = true
            observer.disconnect()
            if (loadTimer) window.clearTimeout(loadTimer)
            if (revealedRef.current) {
                revealedRef.current = false
            }
        }
    }, [id])

    return (
        <Tag
            ref={rootRef}
            id={id}
            className={`section-reveal ${className}`.trim()}
            data-phase={phase}
            {...rest}
        >
            <div className="section-reveal-content">
                {(phase === 'hidden' || phase === 'loading') && (
                    <div
                        className={`section-skeleton-layer ${skeletonOnDark ? 'section-skeleton-on-dark' : ''}`.trim()}
                    >
                        <div className="site-container w-full">
                            <SectionSkeleton tall={skeletonTall} />
                        </div>
                    </div>
                )}
                {children}
            </div>
        </Tag>
    )
}