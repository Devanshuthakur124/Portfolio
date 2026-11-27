import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Send, Mail, CheckCircle, AlertCircle } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FadeInUp, SlideIn } from '../ui/Motion'
import { personalInfo } from '../../data/personalInfo'

const socialLinks = [
  { icon: FaLinkedin, label: 'LinkedIn', href: personalInfo.social.linkedin, color: '#0A66C2', desc: 'Connect professionally' },
  { icon: FaGithub, label: 'GitHub', href: personalInfo.social.github, color: '#fff', desc: 'Explore my code' },
  { icon: Mail, label: 'Email', href: `mailto:${personalInfo.social.email}`, color: '#7295FF', desc: 'Direct message' },
]

const InputField = ({ label, type = 'text', name, value, onChange, placeholder, error, multiline }) => (
  <div>
    <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">{label}</label>
    {multiline ? (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={5}
        className={`w-full glass-card px-4 py-3 rounded-xl text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-primary/50 transition-all resize-none ${
          error ? 'border-red-500/50' : 'border-white/10'
        }`}
      />
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full glass-card px-4 py-3 rounded-xl text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-primary/50 transition-all ${
          error ? 'border-red-500/50' : 'border-white/10'
        }`}
      />
    )}
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
)

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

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
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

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
    <section id="contact" className="relative py-24 md:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <FadeInUp className="mb-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Contact</span>
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="section-title">
            Have an Idea?{' '}
            <span className="gradient-text">Let's Build It.</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            I'm always interested in connecting with developers, exploring opportunities, collaborating on projects, and discussing innovative ideas.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Social links */}
          <SlideIn direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-semibold text-white text-lg mb-2">Get in Touch</h3>
                <p className="text-muted text-sm leading-relaxed">
                  Whether it's a project collaboration, an internship opportunity, or just a conversation about tech — I'd love to hear from you.
                </p>
              </div>

              <div className="space-y-3">
                {socialLinks.map(({ icon: Icon, label, href, color, desc }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={label !== 'Email' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 glass-card p-4 rounded-xl group"
                    whileHover={{ x: 4, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <p className="font-heading font-medium text-white text-sm">{label}</p>
                      <p className="text-muted text-xs">{desc}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Right — Contact form */}
          <SlideIn direction="right" className="lg:col-span-3">
            <div className="glass-card p-8 rounded-2xl">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <CheckCircle size={48} className="text-emerald-400 mb-4" />
                    </motion.div>
                    <h3 className="font-heading font-bold text-white text-xl mb-2">Message Sent!</h3>
                    <p className="text-muted text-sm">Thank you for reaching out. I'll get back to you soon.</p>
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
                      <InputField
                        label="Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        error={errors.name}
                      />
                      <InputField
                        label="Email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        error={errors.email}
                      />
                    </div>

                    <InputField
                      label="Subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project collaboration, internship, etc."
                      error={errors.subject}
                    />

                    <InputField
                      label="Message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your idea or opportunity..."
                      error={errors.message}
                      multiline
                    />

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle size={15} />
                        Something went wrong. Please try again or reach out via LinkedIn.
                      </div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
                      whileHover={{ scale: status === 'submitting' ? 1 : 1.02 }}
                      whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
                    >
                      {status === 'submitting' ? (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  )
}
