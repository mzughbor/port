import portfolio from '../data/portfolioData.json'
import ScrollSectionReveal from './ScrollSectionReveal'

const { profile } = portfolio
const profilePhoto = `${import.meta.env.BASE_URL}${profile.image.replace(/^\//, '')}`

export default function Hero() {
    return (
        <ScrollSectionReveal
            id="home"
            skeletonTall
            className="site-section-x scroll-mt-28 bg-white pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-28 lg:pt-36"
        >
            <div className="site-container grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
                <div>
                    <span className="home-pill mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium">
                        <span className="size-2 rounded-full bg-[#6b7280]" aria-hidden="true" />
                        Available for projects
                    </span>
                    <h1 className="hero-title mb-5 text-[#111827]">
                        {profile.name} builds reliable web products.
                    </h1>
                    <p className="section-copy mb-9 max-w-[500px]">
                        I design and ship full-stack interfaces and APIs focused on clarity, speed, and usability.
                    </p>
                    <div className="flex flex-wrap items-center gap-5">
                        <a href="#projects" className="site-link inline-flex items-center gap-1.5 text-base">
                            View Projects
                            <span className="site-link-arrows" aria-hidden="true">
                                &gt;&gt;
                            </span>
                        </a>
                        <a
                            href="#contact"
                            className="site-link text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-link)]"
                        >
                            Contact
                        </a>
                    </div>
                </div>

                {/* Drop a Three.js or Spline canvas inside this container in V2 */}
                <div
                    id="hero-3d-stage"
                    className="profile-photo-frame relative min-h-[280px] w-full overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#f8fafc] lg:aspect-square lg:min-h-[420px]"
                >
                    <img
                        src={profilePhoto}
                        alt={profile.name}
                        width={800}
                        height={800}
                        fetchPriority="high"
                        className="h-full w-full object-cover object-center"
                    />
                </div>
            </div>
        </ScrollSectionReveal>
    )
}
