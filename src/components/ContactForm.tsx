import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, Send } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { useToast } from './Toast'

interface Fields {
  name: string
  email: string
  subject: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Merci d’indiquer votre nom.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Adresse e-mail invalide.'
  if (f.subject.trim().length < 2) e.subject = 'Merci d’indiquer votre entreprise.'
  if (f.message.trim().length < 10) e.message = 'Votre message doit contenir au moins 10 caractères.'
  return e
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const toast = useToast()

  const set = (k: keyof Fields) => (v: string) => {
    setFields((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate(fields)
    setErrors(e)
    if (Object.keys(e).length) {
      toast('Merci de corriger les champs indiqués.', 'info')
      return
    }
    setSending(true)
    // Pas de backend : on prépare un e-mail pré-rempli dans le client mail du visiteur.
    const subject = `[Portfolio] Contact — ${fields.subject.trim()}`
    const body = `${fields.message.trim()}\n\n—\n${fields.name.trim()}\n${fields.email.trim()}`
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setSending(false)
      setFields(empty)
      toast('Votre client mail s’ouvre avec le message pré-rempli.')
    }, 600)
  }

  const field = (k: keyof Fields, label: string, opts: { type?: string; placeholder: string; autoComplete?: string; textarea?: boolean }) => (
    <div className={opts.textarea ? 'sm:col-span-2' : undefined}>
      <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {opts.textarea ? (
        <textarea
          id={`f-${k}`}
          rows={5}
          value={fields[k]}
          onChange={(e) => set(k)(e.target.value)}
          placeholder={opts.placeholder}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? `e-${k}` : undefined}
          className={`input resize-y ${errors[k] ? '!border-rose-500' : ''}`}
        />
      ) : (
        <input
          id={`f-${k}`}
          type={opts.type ?? 'text'}
          value={fields[k]}
          onChange={(e) => set(k)(e.target.value)}
          placeholder={opts.placeholder}
          autoComplete={opts.autoComplete}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? `e-${k}` : undefined}
          className={`input ${errors[k] ? '!border-rose-500' : ''}`}
        />
      )}
      <AnimatePresence>
        {errors[k] && (
          <motion.p
            id={`e-${k}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 text-xs text-rose-500"
          >
            {errors[k]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <form onSubmit={onSubmit} noValidate className="card h-full p-6">
      <h3 className="mb-1 font-semibold text-ink">Envoyer un message</h3>
      <p className="mb-5 text-sm text-muted">Le message s’ouvrira dans votre client mail, prêt à être envoyé.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {field('name', 'Nom', { placeholder: 'Jeanne Martin', autoComplete: 'name' })}
        {field('email', 'E-mail', { type: 'email', placeholder: 'jeanne@entreprise.fr', autoComplete: 'email' })}
        <div className="sm:col-span-2">{field('subject', 'Entreprise', { placeholder: 'Nom de votre entreprise', autoComplete: 'organization' })}</div>
        {field('message', 'Message', { placeholder: 'Bonjour Grégoire, …', textarea: true })}
      </div>
      <button type="submit" disabled={sending} className="btn-primary mt-5 w-full sm:w-auto">
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {sending ? 'Préparation…' : 'Envoyer le message'}
      </button>
    </form>
  )
}
