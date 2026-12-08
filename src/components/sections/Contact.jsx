import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Phone, FileText, Clock, Copy, Check } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personalInfo } from '../../data/personalInfo'
import { ScrambleText } from '../PixelSprite'

const topics = ['Internship', 'AI / Full-Stack Project', 'Collaboration', 'Just saying hi']

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: topics[0],
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ cls: '', text: '' })
  const [submitting, setSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.social.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = true
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = true
    if (!form.message.trim()) errs.message = true
    setErrors(errs)

    if (Object.keys(errs).length > 0) {
      setStatus({ cls: 'err', text: 'Please fill in your name, a valid email, and a message.' })
      return
    }

    setSubmitting(true)
    setStatus({ cls: '', text: 'Sending…' })

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            reply_to: form.email,
            phone: form.phone || 'Not provided',
            subject: `[${form.topic}] Portfolio message from ${form.name}`,
            message: form.message,
            to_email: personalInfo.social.email,
          },
          publicKey
        )
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${personalInfo.social.email}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone || '-',
            _subject: `[${form.topic}] Portfolio message from ${form.name}`,
            message: form.message,
            _captcha: 'false',
          }),
        })
        if (!res.ok) throw new Error('Send failed')
      }

      setStatus({ cls: 'ok', text: "Thanks, your message is in. I'll get back to you soon." })
      setForm({ name: '', email: '', phone: '', topic: topics[0], message: '' })
    } catch {
      setStatus({
        cls: 'err',
        text: "That didn't go through. Please try again or email me directly.",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="contact-section" id="contact" data-theme="dark">
      <div className="wrap">
        <div className="sec-label">
          <span>[05]</span> Contact
        </div>

        <h2 className="px-font text-5xl sm:text-7xl lg:text-8xl leading-[0.9] mb-5">
          <ScrambleText text="Have an Idea?" />
          <br />
          <span className="neon-text">Let's Build It.</span>
        </h2>

        <p className="sec-sub">
          Open to AI/ML &amp; Full-Stack internships, collaborative engineering, or talking through a build.
        </p>

        <div className="contact-grid">
          {/* Left: Frosted Brutalist Form */}
          <form className="contact-glass space-y-5" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[11px] uppercase text-[#a39f8a] mb-2">
                  Your name <em className="text-[#3bff5b] not-italic">*</em>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="What should I call you?"
                  className={`field-input ${errors.name ? '!border-[#ff5a3c]' : ''}`}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase text-[#a39f8a] mb-2">
                  Email <em className="text-[#3bff5b] not-italic">*</em>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Where can I reply?"
                  className={`field-input ${errors.email ? '!border-[#ff5a3c]' : ''}`}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase text-[#a39f8a] mb-2">
                Phone or WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Optional — if you'd rather talk"
                className="field-input"
              />
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase text-[#a39f8a] mb-2.5">
                What's this about?
              </span>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => {
                  const checked = form.topic === t
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, topic: t }))}
                      className={`font-mono text-[11px] uppercase px-3 py-2 border transition-colors ${
                        checked
                          ? 'bg-[#3bff5b] text-[#0b0b09] border-[#3bff5b] font-bold'
                          : 'border-[#f6f3e4]/35 text-[#f6f3e4] hover:border-[#3bff5b]'
                      }`}
                    >
                      {t}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase text-[#a39f8a] mb-2">
                Message <em className="text-[#3bff5b] not-italic">*</em>
              </label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a little about what you're building or hiring for"
                className={`field-input resize-y ${errors.message ? '!border-[#ff5a3c]' : ''}`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn-brutal btn-neon disabled:opacity-60"
              >
                <span>{submitting ? 'Sending…' : 'Send message'}</span>
                <span>→</span>
              </button>

              {status.text && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`font-mono text-xs ${
                    status.cls === 'ok'
                      ? 'text-[#3bff5b]'
                      : status.cls === 'err'
                      ? 'text-[#ff8a70]'
                      : 'text-[#a39f8a]'
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>

          {/* Right: Reach me directly */}
          <aside className="contact-glass">
            <h3 className="px-font text-3xl text-[#3bff5b] uppercase mb-5">
              Reach me directly
            </h3>

            <ul className="divide-y divide-white/10">
              <li className="direct-item py-3.5 flex items-center gap-3.5">
                <i className="direct-ico">
                  <Clock size={18} />
                </i>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase text-[#a39f8a] block">
                    Availability
                  </span>
                  <div className="inline-flex items-center gap-2 text-sm text-[#f6f3e4]">
                    <i className="blink" aria-hidden="true" />
                    <span>{personalInfo.availability}</span>
                  </div>
                </div>
              </li>

              <li className="direct-item py-3.5 flex items-center gap-3.5">
                <i className="direct-ico">
                  <Mail size={18} />
                </i>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] uppercase text-[#a39f8a] block">
                    Email
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${personalInfo.social.email}`}
                      className="text-sm sm:text-base text-[#f6f3e4] hover:text-[#3bff5b] transition-colors break-all"
                    >
                      {personalInfo.social.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="text-xs font-mono border border-white/20 px-2 py-1 hover:border-[#3bff5b] hover:text-[#3bff5b] inline-flex items-center gap-1 shrink-0"
                    >
                      {copied ? <Check size={11} /> : <Copy size={11} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </li>

              <li className="direct-item py-3.5 flex items-center gap-3.5">
                <i className="direct-ico">
                  <Phone size={18} />
                </i>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase text-[#a39f8a] block">
                    Phone
                  </span>
                  <a
                    href={`tel:${personalInfo.social.phone.replace(/\s+/g, '')}`}
                    className="text-sm sm:text-base text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
                  >
                    {personalInfo.social.phone}
                  </a>
                </div>
              </li>

              <li className="direct-item py-3.5 flex items-center gap-3.5">
                <i className="direct-ico">
                  <FileText size={18} />
                </i>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase text-[#a39f8a] block">
                    Resume
                  </span>
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
                  >
                    View / Download PDF ↗
                  </a>
                </div>
              </li>

              <li className="direct-item py-3.5 flex items-center gap-3.5">
                <i className="direct-ico">
                  <FaLinkedin size={18} />
                </i>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase text-[#a39f8a] block">
                    LinkedIn
                  </span>
                  <a
                    href={personalInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
                  >
                    /in/devanshuthakur124 ↗
                  </a>
                </div>
              </li>

              <li className="direct-item py-3.5 flex items-center gap-3.5">
                <i className="direct-ico">
                  <FaGithub size={18} />
                </i>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase text-[#a39f8a] block">
                    GitHub
                  </span>
                  <a
                    href={personalInfo.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
                  >
                    @Devanshuthakur124 ↗
                  </a>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
