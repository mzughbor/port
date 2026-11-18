import { useEffect, useState } from 'react'
import portfolio from '../data/portfolioData.json'

const { profile } = portfolio;

const titles = [
    `${profile.title} specializing in modern React, Next.js, and Node.js ecosystems.`,
    'Full-Stack Developer architecting high-throughput Django backends & robust APIs.',
    'Engineering production-ready web products through AI-accelerated workflows.'
];

const heroImages = [
    `${import.meta.env.BASE_URL}hero-img.jpg`,
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1691283428315-VWR67Y8VIS5FNV778EPC/Art_of_Alex_Alice_2.jpg",
    `${import.meta.env.BASE_URL}hero-img.webp`,
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493957413-E09FKS93UXLRR48XP10A/Art_of_Alex_Alice_44.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1691283513606-I5KWP01POO06WLVXJNSJ/Art_of_Alex_Alice_1.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493959291-6DXKRQRYLB0T900GFR8W/Art_of_Alex_Alice_46.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493956022-T2PRJWQF08BDIW6RIGIO/Art_of_Alex_Alice_43.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493932580-RX5QG24ML6BZNNPGLXJG/Art_of_Alex_Alice_16.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493934032-DPGER6X2OT2KI8QJ2EKF/Art_of_Alex_Alice_18.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493941446-CU0L00DYZVULSS0JBVQI/Art_of_Alex_Alice_29.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493937111-6ZKVPIAAA8X035ASMGBB/Art_of_Alex_Alice_23.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493929490-NH684T383VWP2W1IAD3A/Art_of_Alex_Alice_13.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493944248-YL3L4VOBZ7OC0WMLK4B5/Art_of_Alex_Alice_33.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493945547-IR24AZ0C8JORHR9M92AW/Art_of_Alex_Alice_35.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1693654619768-ZIWTTONSPZK17OQYD5GL/Art_of_Alex_Alice_39.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1692493952261-08IFFUBY0YISOJ46Y0CI/Art_of_Alex_Alice_41.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1693654380197-J7F8Z3QGZEQX3PO36QJ3/Art_of_Alex_Alice_42.jpg",
    "https://images.squarespace-cdn.com/content/v1/54fc8146e4b02a22841f4df7/1693654380197-J7F8Z3QGZEQX3PO36QJ3/Art_of_Alex_Alice_100.jpg",
]

const heroDescription = "Bridging the gap between robust system architecture and seamless user experiences. Focused on database optimization, clean code reviews, and high-performance deployments that scale smoothly under real-world traffic.";

function TypingTitle() {
    const [visibleTitle, setVisibleTitle] = useState(titles[0])

    useEffect(() => {
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
        let titleIndex = 0
        let currentText = titles[0]
        let erasing = true
        let timer

        const tick = () => {
            if (erasing) {
                currentText = currentText.slice(0, -1)
                if (!currentText) {
                    titleIndex = (titleIndex + 1) % titles.length
                    erasing = false
                }
            } else {
                currentText = titles[titleIndex].slice(0, currentText.length + 1)
            }
            setVisibleTitle(currentText)

            let delay = erasing ? 45 : 90
            if (!erasing && currentText === titles[titleIndex]) {
                erasing = true
                delay = 2500
            } else if (!currentText) {
                delay = 300
            }
            timer = window.setTimeout(tick, delay)
        }

        const handleMotionChange = () => {
            window.clearTimeout(timer)
            titleIndex = 0
            currentText = titles[0]
            erasing = true
            if (motionPreference.matches) {
                setVisibleTitle(titles.join(' and '))
            } else {
                setVisibleTitle(currentText)
                timer = window.setTimeout(tick, 2500)
            }
        }

        timer = window.setTimeout(handleMotionChange, 0)
        motionPreference.addEventListener('change', handleMotionChange)
        return () => {
            window.clearTimeout(timer)
            motionPreference.removeEventListener('change', handleMotionChange)
        }
    }, [])

    return (
        <span>
            <span className="sr-only">{titles.join(' and ')}.</span>
            <span aria-hidden="true">
                {visibleTitle}
                <span className="ml-1 inline-block h-[0.9em] w-[0.06em] animate-pulse bg-current align-baseline motion-reduce:hidden" />
            </span>
        </span>
    )
}

export default function Hero() {
    const [images, setImages] = useState({ active: 0, previous: null })
    const [paused, setPaused] = useState(false)

    useEffect(() => {
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
        let timer

        function updateTimer() {
            window.clearInterval(timer)
            if (!paused && !motionPreference.matches && heroImages.length > 1) {
                timer = window.setInterval(() => {
                    setImages(({ active }) => ({
                        active: (active + 1) % heroImages.length,
                        previous: active,
                    }))
                }, 5000)
            }
        }

        updateTimer()
        motionPreference.addEventListener('change', updateTimer)

        return () => {
            window.clearInterval(timer)
            motionPreference.removeEventListener('change', updateTimer)
        }
    }, [paused])

    return (
        <section id="home" className="relative flex min-h-screen w-full scroll-mt-28 items-center overflow-hidden bg-[#202124] px-4 py-24 text-white sm:px-6 sm:py-28 lg:px-8">
            {heroImages.map((src, index) => (
                <img
                    key={src}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${index === images.active ? 'z-10 opacity-100' : index === images.previous ? 'z-0 opacity-100' : 'z-0 opacity-0'}`}
                />
            ))}

            <div aria-hidden="true" className="absolute inset-0 z-20 bg-black/70" />

            <div className="z-30 mx-auto flex w-full max-w-7xl items-center sm:relative">
                <div className="flex w-full min-w-0 max-w-3xl flex-col items-start text-left sm:w-4/5 sm:pr-3">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
                        <span className="size-2 rounded-full bg-[#a8fa72]"></span>
                        Available for New Opportunities
                    </div>
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl xl:text-6xl">
                        I'm {profile.name},<br />
                        <TypingTitle />
                    </h1>
                    <p className="mt-5 max-w-2xl text-base font-normal leading-relaxed text-white sm:mt-6 sm:text-lg lg:text-xl">
                        {heroDescription}
                    </p>
                
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#projects"
                            className="rounded-full bg-[var(--palette-movy)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6e21b8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Explore Projects ↗
                        </a>
                        <a
                            href="#contact"
                            className="rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Contact me
                        </a>
                    </div>
                </div>
                <div className="absolute bottom-4 right-4 flex justify-end sm:static sm:ml-auto sm:w-1/5 sm:shrink-0">
                    <button
                        type="button"
                        onClick={() => setPaused((current) => !current)}
                        aria-label={paused ? 'Resume background slideshow' : 'Pause background slideshow'}
                        className="inline-flex size-12 items-center justify-center rounded-full border border-white bg-black/30 text-white transition-colors hover:bg-white hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
                            {paused ? (
                                <path d="M8 5v14l11-7z" />
                            ) : (
                                <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}