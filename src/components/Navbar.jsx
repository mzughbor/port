import { useEffect, useState } from 'react'
import AnimatedLogo from './AnimatedLogo'

export default function Navbar({ homePath = '' }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const navItems = [
        ['Home', `${homePath}`],
        ['About', `${homePath}about/`],
        ['Skills', `${homePath}#services`],
        ['Resume', `${homePath}#resume`],
        ['Projects', `${homePath}#projects`],
        ['Contact', `${homePath}#contact`],
    ];

    useEffect(() => {
        const updateScrollState = () => setIsScrolled(window.scrollY > 12)
        updateScrollState()
        window.addEventListener('scroll', updateScrollState, { passive: true })
        return () => window.removeEventListener('scroll', updateScrollState)
    }, [])

    useEffect(() => {
        if (!isMenuOpen) return undefined

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = previousOverflow
        }
    }, [isMenuOpen])

    return (
        <nav
            aria-label="Main navigation"
            onKeyDown={(event) => {
                if (event.key === 'Escape') setIsMenuOpen(false)
            }}
            className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${isScrolled && !isMenuOpen ? 'shadow-[0_1px_8px_rgba(60,64,67,0.12)]' : ''}`}
        >
            <div className="relative mx-auto flex max-w-7xl items-center gap-4 px-4 py-2.5 sm:px-6 md:px-8">
                <a href={`${homePath}#home`} aria-label="Mahmoud Zughbor home" className={`relative block h-8 w-[116px] shrink-0 ${isMenuOpen ? 'z-[110]' : ''}`}>
                    <AnimatedLogo key={isMenuOpen ? 'menu-logos' : 'nav-logos'} transparentOnly={isMenuOpen} />
                </a>

                <ul className="ml-auto hidden items-center gap-1 md:flex">
                    {navItems.map(([label, href]) => (
                        <li key={label} className="shrink-0">
                            <a
                                href={href}
                                className="block whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#f3f4f6] hover:text-[#111827]"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                    className={`mobile-nav-toggle relative z-[110] ml-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200 md:hidden ${isMenuOpen ? 'text-[#111827] hover:bg-[#e5e7eb]' : 'text-[#374151] hover:bg-[#f3f4f6]'}`}
                >
                    <span className="flex w-5 flex-col items-center justify-center gap-1.5" aria-hidden="true">
                        <span
                            className={`block h-0.5 w-5 origin-center rounded-full bg-current transition-transform duration-200 ease-out ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`}
                        />
                        <span
                            className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${isMenuOpen ? 'scale-x-0 opacity-0' : ''}`}
                        />
                        <span
                            className={`block h-0.5 w-5 origin-center rounded-full bg-current transition-transform duration-200 ease-out ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`}
                        />
                    </span>
                </button>
            </div>

            <div
                id="mobile-navigation"
                className={`mobile-nav-panel fixed inset-0 z-[100] flex flex-col border-l border-[#e5e7eb] bg-white pt-[4.75rem] md:hidden ${isMenuOpen ? 'mobile-nav-panel-open pointer-events-auto' : 'mobile-nav-panel-closed pointer-events-none'}`}
                aria-hidden={!isMenuOpen}
                {...(!isMenuOpen ? { inert: '' } : {})}
            >
                <ul className="flex flex-1 flex-col justify-center gap-1 px-8 pb-16">
                    {navItems.map(([label, href], index) => (
                        <li
                            key={label}
                            className={isMenuOpen ? 'mobile-nav-item mobile-nav-item-visible' : 'mobile-nav-item'}
                            style={isMenuOpen ? { animationDelay: `${index * 40}ms` } : undefined}
                        >
                            <a
                                href={href}
                                onClick={() => setIsMenuOpen(false)}
                                tabIndex={isMenuOpen ? 0 : -1}
                                className="font-display block rounded-2xl px-4 py-4 text-3xl font-semibold tracking-wide text-[#111827] transition-colors hover:bg-[#f3f4f6] active:bg-[#e5e7eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}