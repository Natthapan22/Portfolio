import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { Github, Linkedin } from '../components/BrandIcons'
import { useState, type FormEvent } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import duotone from '../assets/contact-duotone.webp'
import { Button } from '../components/Button'
import { PageHeader } from '../components/Heading'
import { PlaceholderBadge } from '../components/Placeholder'
import { Reveal } from '../components/Reveal'
import { contact } from '../data/profile'
import { useMedia } from '../lib/env'

type Fields = { name: string; email: string; subject: string; message: string }
const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (!f.name.trim()) e.name = 'Please add your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please add a valid email.'
  if (f.message.trim().length < 10) e.message = 'A few more words, please (10+ characters).'
  return e
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow">{label}</label>
      {children}
      <AnimatePresence>{error && <motion.p id={`${id}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-xs text-[#B4533C] dark:text-[#F0A08B]">{error}</motion.p>}</AnimatePresence>
    </div>
  )
}

const input = 'mt-2 w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-fg focus-visible:outline-none'

function DuotonePanel() {
  const desktop = useMedia('(min-width: 1024px)')
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, -40])
  if (!desktop) return null
  return (
    <motion.div style={{ y }} aria-hidden className="pointer-events-none absolute top-28 right-10 h-[26rem] w-[20rem] overflow-hidden rounded-[2rem] opacity-90 xl:right-16">
      <img src={duotone} alt="" width={720} height={900} loading="lazy" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-70" />
      <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-fg/10" />
    </motion.div>
  )
}

export default function Contact() {
  const [f, setF] = useState<Fields>(empty)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [opened, setOpened] = useState(false)
  const [copied, setCopied] = useState(false)
  const email = contact.email.value

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = validate(f)
    setErrors(v)
    if (Object.keys(v).length) return
    const subject = f.subject.trim() || `Hello from ${f.name.trim()}`
    const body = `${f.message.trim()}\n\n${f.name.trim()}\n${f.email.trim()}`
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank', 'noopener')
    setOpened(true)
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* clipboard blocked */ }
  }

  const links = [
    { icon: Phone, label: 'Phone', value: contact.phone.value.label, href: contact.phone.value.href },
    { icon: Github, label: 'GitHub', value: contact.github.value.label, href: contact.github.value.href },
    { icon: MessageCircle, label: 'Line', value: contact.line.value.label, href: contact.line.value.href },
  ]

  return (
    <>
      <div className="relative"><DuotonePanel />
      <PageHeader index="06" eyebrow="Contact" title={<>Let's build something <em className="text-accent">together</em>.</>}
        intro="Open to full-time roles in full-stack development, infrastructure and IT support. The quickest way to reach me is email." />
      </div>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 pb-32 sm:px-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Email</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a href={`mailto:${email}`} className="group font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight break-all">
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{email}</span>
              </a>
              <button onClick={copy} aria-label="Copy email address" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-fg">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
                    {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span aria-live="polite" className="text-xs text-muted">{copied ? 'Copied' : ''}</span>
            </div>
          </Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {links.map(({ icon: I, label, value, href }, i) => (
              <Reveal as="li" key={label} delay={i * 0.06}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><I size={18} strokeWidth={1.5} className="text-muted" /><span><span className="eyebrow block">{label}</span><span className="text-lg">{value}</span></span></span>
                  <ArrowUpRight size={18} className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg" />
                </a>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.2}>
              <div className="flex items-center justify-between gap-4 py-5 text-muted" title={contact.linkedin.note}>
                <span className="flex items-center gap-4"><Linkedin size={18} strokeWidth={1.5} /><span><span className="eyebrow block">LinkedIn</span><span className="text-lg">Profile link coming soon</span></span></span>
                <PlaceholderBadge note={contact.linkedin.note} />
              </div>
            </Reveal>
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-7 shadow-soft sm:p-10">
            <AnimatePresence mode="wait">
              {!opened ? (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className="space-y-7">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-3xl">Write a message</p>
                    <Mail size={20} strokeWidth={1.5} className="text-muted" />
                  </div>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <Field id="name" label="Name" error={errors.name}>
                      <input id="name" className={input} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input id="email" type="email" className={input} value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
                    </Field>
                  </div>
                  <Field id="subject" label="Subject (optional)">
                    <input id="subject" className={input} value={f.subject} onChange={set('subject')} placeholder="Role, project or question" />
                  </Field>
                  <Field id="message" label="Message" error={errors.message}>
                    <textarea id="message" rows={4} className={`${input} resize-none`} value={f.message} onChange={set('message')} placeholder="Tell me a little about it" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
                  </Field>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="max-w-xs text-xs text-muted">No server involved: this opens Gmail in a new tab with the message filled in, ready for you to send.</p>
                    <Button type="submit">Open in Gmail <Send size={15} /></Button>
                  </div>
                </motion.form>
              ) : (
                <motion.div key="opened" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="py-6" role="status">
                  <Mail size={28} strokeWidth={1.4} className="text-accent" />
                  <p className="font-display mt-6 text-4xl">Gmail should be open in a new tab.</p>
                  <p className="mt-3 max-w-md text-muted">The message is drafted to {email}. Press send there to reach me. If nothing opened, copy the address above and email me directly.</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button variant="ghost" onClick={() => setOpened(false)}>Back to the form</Button>
                    <Button variant="ghost" onClick={copy}>{copied ? 'Copied' : 'Copy email'}</Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>
    </>
  )
}
