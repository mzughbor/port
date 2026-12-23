import { useState } from 'react'
import ScrollSectionReveal from './ScrollSectionReveal'

function resolveFormspreeId(profile) {
    const fromEnv = import.meta.env.VITE_FORMSPREE_FORM_ID
    const fromProfile = profile.formspreeId?.trim()
    return fromEnv || fromProfile || null
}

export default function ContactSection({ profile }) {
    const formspreeId = resolveFormspreeId(profile)
    const [status, setStatus] = useState('idle')

    async function handleSubmit(event) {
        event.preventDefault()
        const form = event.currentTarget

        if (!form.reportValidity()) {
            setStatus('idle')
            return
        }

        const data = new FormData(form)
        const name = String(data.get('name') ?? '').trim()
        const email = String(data.get('email') ?? '').trim()
        const subject = String(data.get('subject') ?? '').trim()
        const message = String(data.get('message') ?? '').trim()

        if (!name || !email || !message) return

        if (formspreeId) {
            setStatus('sending')
            data.set('_replyto', email)
            data.set('_subject', subject || `Portfolio inquiry from ${name}`)

            try {
                const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
                    method: 'POST',
                    body: data,
                    headers: { Accept: 'application/json' },
                })
                if (response.ok) {
                    form.reset()
                    setStatus('success')
                    return
                }
                setStatus('error')
            } catch {
                setStatus('error')
            }
            return
        }

        const mailSubject = encodeURIComponent(subject || `Portfolio inquiry from ${name}`)
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
        window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${body}`
    }

    return (
        <ScrollSectionReveal id="contact" skeletonTall skeletonOnDark className="site-band-dark site-section-x scroll-mt-28 bg-[var(--site-dark)] py-20 sm:py-24">
            <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-16">
                <div className="site-section-block min-w-0">
                    <p className="section-eyebrow">Contact</p>
                    <h2 className="section-title mt-3 text-white">Let’s build something useful.</h2>
                    <p className="section-copy mt-3 max-w-2xl">
                        Available for web development opportunities and collaborations.
                    </p>
                    <div className="section-meta mt-8 flex flex-col items-start gap-3 sm:text-base">
                        <a className="contact-direct-link" href={`mailto:${profile.email}`}>
                            {profile.email}
                        </a>
                        <a className="contact-direct-link" href={`tel:${profile.phone.replaceAll(' ', '')}`}>
                            {profile.phone}
                        </a>
                        <p className="section-meta">{profile.location}</p>
                    </div>
                </div>

                <form className="contact-form contact-form-panel w-full max-w-md lg:max-w-none lg:justify-self-end" onSubmit={handleSubmit} noValidate>
                    <div className="contact-form-field">
                        <label className="contact-form-label" htmlFor="contact-name">
                            Name
                        </label>
                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Your name"
                            className="contact-form-input"
                        />
                    </div>
                    <div className="contact-form-field">
                        <label className="contact-form-label" htmlFor="contact-email">
                            Email
                        </label>
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="contact-form-input"
                        />
                    </div>
                    <div className="contact-form-field">
                        <label className="contact-form-label" htmlFor="contact-subject">
                            Subject <span className="contact-form-optional">(optional)</span>
                        </label>
                        <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            autoComplete="off"
                            placeholder="Project type or question"
                            className="contact-form-input"
                        />
                    </div>
                    <div className="contact-form-field">
                        <label className="contact-form-label" htmlFor="contact-message">
                            Message
                        </label>
                        <textarea
                            id="contact-message"
                            name="message"
                            required
                            rows={5}
                            placeholder="What would you like to build or discuss?"
                            className="contact-form-input contact-form-textarea"
                        />
                    </div>
                    <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                    <button type="submit" className="contact-form-submit" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending…' : 'Send message'}
                    </button>
                    {status === 'success' && (
                        <p className="contact-form-status contact-form-status-success" role="status">
                            Thanks — your message was sent. I&apos;ll get back to you soon.
                        </p>
                    )}
                    {status === 'error' && (
                        <p className="contact-form-status contact-form-status-error" role="alert">
                            Something went wrong. Email me directly at{' '}
                            <a className="contact-direct-link" href={`mailto:${profile.email}`}>
                                {profile.email}
                            </a>
                            .
                        </p>
                    )}
                </form>
            </div>
        </ScrollSectionReveal>
    )
}