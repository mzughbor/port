const baseUrl = import.meta.env.BASE_URL

function projectHref(project) {
    if (project.detailPath) return `${baseUrl}${project.detailPath}`
    return project.demoLink
}

function cardTags(project) {
    const stack = project.techStack?.slice(0, 2) ?? []
    return [project.category, ...stack].filter(Boolean)
}

export default function ProjectCard({ project }) {
    const href = projectHref(project)
    const isExternal = !project.detailPath
    const mediaLabel = project.detailPath
        ? `Open ${project.title} case study`
        : `View ${project.title}`
    const summary = project.cardSummary ?? project.description
    const previewSrc = project.previewImage
        ? (project.previewImage.startsWith('http')
            ? project.previewImage
            : `${baseUrl}${project.previewImage}`)
        : null

    return (
        <article className="group flex h-full min-h-full w-full flex-col rounded-3xl border border-[#e5e7eb] bg-white p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#d1d5db] hover:shadow-[0_20px_40px_-15px_rgba(17,24,39,0.08)]">
            <a
                href={href}
                aria-label={mediaLabel}
                {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="mb-5 block aspect-[16/10] shrink-0 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f1f5f9] p-4"
            >
                {previewSrc ? (
                    <img
                        src={previewSrc}
                        alt={`${project.title} interface preview`}
                        loading="lazy"
                        className="h-full w-full rounded-[10px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#f8fafc] text-sm font-medium text-[#64748b]">
                        Project preview
                    </div>
                )}
            </a>

            <div className="flex min-h-0 flex-1 flex-col px-1.5 pb-1.5">
                <div className="mb-3.5 flex min-h-14 flex-wrap content-start gap-2" aria-label={`${project.title} category and stack`}>
                    {cardTags(project).map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[0.78rem] font-medium text-[var(--text-muted)]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="mb-2.5 min-h-[3.5rem] text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-[#111827]">
                    <a
                        href={href}
                        {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="line-clamp-2 text-inherit no-underline transition-colors duration-150 group-hover:text-[var(--site-link)]"
                    >
                        {project.title}
                    </a>
                </h3>

                <p className="section-copy mb-6 line-clamp-2 min-h-[3.25rem] text-[0.98rem]">
                    {summary}
                </p>

                <div className="mt-auto flex min-h-12 flex-wrap items-center gap-5 border-t border-[#f1f5f9] pt-4">
                    {project.detailPath ? (
                        <a
                            href={`${baseUrl}${project.detailPath}`}
                            className="site-link inline-flex items-center gap-1.5 text-[0.95rem]"
                        >
                            Read Case Study
                            <span
                                aria-hidden="true"
                                className="site-link-arrows transition-transform duration-200 group-hover:translate-x-0.5"
                            >
                                &gt;&gt;
                            </span>
                        </a>
                    ) : (
                        <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noreferrer"
                            className="site-link inline-flex items-center gap-1.5 text-[0.95rem]"
                        >
                            View Project
                            <span
                                aria-hidden="true"
                                className="site-link-arrows transition-transform duration-200 group-hover:translate-x-0.5"
                            >
                                &gt;&gt;
                            </span>
                        </a>
                    )}
                    {project.demoLink && project.detailPath && (
                        <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noreferrer"
                            className="site-link text-[0.92rem] font-medium"
                        >
                            Live Site
                        </a>
                    )}
                    {project.repositoryLink && (
                        <a
                            href={project.repositoryLink}
                            target="_blank"
                            rel="noreferrer"
                            className="site-link text-[0.92rem] font-medium"
                        >
                            Source Code
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}