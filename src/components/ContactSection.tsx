import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/portfolioData'
import ContactForm from './ContactForm'
import { useToast } from './Toast'
import { LinkedinIcon, Reveal, Section, SectionHeader } from './ui'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Repli pour les contextes où l'API Clipboard est indisponible
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  const toast = useToast()

  const onCopy = async () => {
    const ok = await copyText(profile.email)
    if (ok) {
      setCopied(true)
      toast('Adresse e-mail copiée')
      window.setTimeout(() => setCopied(false), 2000)
    } else toast('Copie impossible : sélectionnez l’adresse manuellement', 'info')
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
        copied ? 'border-emerald-500/30 bg-emerald-500/10 text-success' : 'border-line bg-surface text-ink hover:bg-subtle-2'
      }`}
      aria-label="Copier l’adresse e-mail"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? 'ok' : 'copy'}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.15 }}
          className="inline-flex"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </motion.span>
      </AnimatePresence>
      {copied ? 'Copié !' : 'Copier'}
    </button>
  )
}

export default function ContactSection() {
  const rows = [
    { icon: Mail, label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, extra: <CopyEmailButton /> },
    { icon: Phone, label: 'Téléphone', value: profile.phone, href: profile.phoneHref },
    { icon: LinkedinIcon, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
    { icon: MapPin, label: 'Localisation', value: profile.location },
  ]

  return (
    <Section id="contact" className="border-t border-line bg-surface/40">
      <SectionHeader index="06" eyebrow="Contact" title="Contact & alternance" />

      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-7 text-white ring-1 ring-transparent sm:p-10 dark:bg-[#0E1626] dark:ring-line">
          <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
          <div aria-hidden className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-success/25 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-white/15">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ouvert aux opportunités
              </span>
              <p className="mt-4 text-xl leading-snug font-medium text-white/90 sm:text-2xl">
                Recherche d'un <strong className="font-semibold text-white">contrat d'apprentissage d'un an en cybersécurité</strong> à partir de{' '}
                <strong className="font-semibold text-white">septembre 2027</strong> (mobilité sur toute la France).
              </p>
            </div>
            <a href={profile.cvUrl} download className="btn !bg-white !px-5 !py-3 text-slate-900 hover:!bg-slate-100">
              <Download className="h-4 w-4" />
              {profile.cvLabel}
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <ul className="card h-full divide-y divide-line">
            {rows.map((r) => {
              const Icon = r.icon
              return (
                <li key={r.label} className="flex items-center gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-subtle-2 text-ink">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-muted">{r.label}</p>
                    {r.href ? (
                      <a
                        href={r.href}
                        {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="block truncate text-sm font-medium text-ink hover:text-accent"
                      >
                        {r.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-ink">{r.value}</p>
                    )}
                  </div>
                  {r.extra}
                </li>
              )
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.06}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
