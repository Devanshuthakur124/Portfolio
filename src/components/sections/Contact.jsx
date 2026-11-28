import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Send, Mail, CheckCircle, AlertCircle, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FadeInUp } from '../ui/Motion'
import { personalInfo } from '../../data/personalInfo'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.social.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required.'
    if (!form.email.trim()) errs.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.'
    if (!form.subject.trim()) errs.subject = 'Subject is required.'
    if (!form.message.trim()) errs.message = 'Message is required.'
    return errs
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setStatus('submitting')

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
            subject: form.subject,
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
            _subject: form.subject,
            message: form.message,
            _captcha: 'false',
          }),
        })
        if (!res.ok) throw new Error('Failed to send')
      }

      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight mt-3 mb-4">
            Let's build something exceptional together.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            Have a project in mind, an internship opportunity, or simply want to connect? Reach out directly through any verified channel or the form below.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Verified Channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Primary Channel: Direct Email */}
            <div className="bento-card-hover rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-400">
                  Primary Channel
                </span>
                <Mail size={16} className="text-zinc-400" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 mb-1">Direct Email</h3>
              <p className="font-mono-tech text-xs text-zinc-300 mb-3">
                {personalInfo.social.email}
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${personalInfo.social.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
                >
                  Launch Mail <ArrowUpRight size={12} />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.12] transition-colors"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? 'Copied!' : 'Copy Address'}
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card-hover rounded-2xl p-5 flex items-center justify-between group block"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-200">
                  <FaLinkedin size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-100 group-hover:text-white">
                    LinkedIn
                  </h3>
                  <p className="font-mono-tech text-xs text-zinc-400">
                    linkedin.com/in/devanshuthakur124
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
            </a>

            {/* GitHub Lab */}
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card-hover rounded-2xl p-5 flex items-center justify-between group block"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-200">
                  <FaGithub size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-100 group-hover:text-white">
                    GitHub Lab
                  </h3>
                  <p className="font-mono-tech text-xs text-zinc-400">
                    github.com/Devanshuthakur124
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
            </a>

            {/* Location & Availability */}
            <div className="bento-card rounded-2xl p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-zinc-400" />
                <div>
                  <p className="text-sm font-semibold text-zinc-100">Amritsar, India</p>
                  <p className="text-xs text-zinc-400">Available for Remote &amp; On-Site Roles</p>
                </div>
              </div>
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
          </div>

          {/* Right: EmailJS Contact Form */}
          <div className="lg:col-span-7">
            <div className="bento-card rounded-2xl p-6 sm:p-8 h-full">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center py-16 text-center"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <CheckCircle size={44} className="text-emerald-400 mb-4" />
                    <h3 className="text-xl font-bold text-zinc-100 mb-2">Message Sent!</h3>
                    <p className="text-zinc-400 text-sm">
                      Thank you for reaching out. I'll get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-mono-tech text-[11px] uppercase text-zinc-400 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block font-mono-tech text-[11px] uppercase text-zinc-400 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-zinc-400 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Project collaboration, internship, etc."
                        className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
                      />
                      {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject}</p>}
                    </div>

                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-zinc-400 mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your idea or opportunity..."
                        className="w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle size={15} />
                        Something went wrong. Please try again or email directly.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-all disabled:opacity-60"
                    >
                      <Send size={15} />
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
