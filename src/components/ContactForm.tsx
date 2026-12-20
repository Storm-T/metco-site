'use client'

import Link from 'next/link'
import { type FormEvent, useState } from 'react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formEl = event.currentTarget
    setStatus('sending')

    const form = new FormData(formEl)
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      phone: form.get('phone'),
      subject: form.get('subject'),
      message: form.get('message'),
      website: form.get('website'),
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) throw new Error()
      setStatus('sent')
      formEl.reset()
    } catch {
      setStatus('error')
    }
  }

  const fieldClassName = 'contact-field h-[90px] w-full border-0 bg-[#eef2f4] px-[25px] text-[16px] leading-[30px] text-[#595a5c] placeholder:text-[#595a5c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056c8f]'

  return (
    <form onSubmit={handleSubmit} className="contact-form w-full" data-reveal="fade-up">
      {/* Anti-spam trap: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Ne pas remplir
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-[36px]">
        <label className="block">
          <span className="sr-only">Votre nom</span>
          <input name="name" required maxLength={200} autoComplete="name" aria-label="Votre nom" className={fieldClassName} placeholder="Votre nom" />
        </label>
        <label className="block">
          <span className="sr-only">Votre adresse email</span>
          <input name="email" required maxLength={254} type="email" autoComplete="email" aria-label="Votre adresse email" className={fieldClassName} placeholder="Votre adresse email" />
        </label>
        <label className="block">
          <span className="sr-only">Numéro de téléphone</span>
          <input name="phone" maxLength={50} type="tel" autoComplete="tel" aria-label="Numéro de téléphone" className={fieldClassName} placeholder="Numéro de téléphone" />
        </label>
        <label className="block">
          <span className="sr-only">Objet</span>
          <input name="subject" required maxLength={200} aria-label="Objet" className={fieldClassName} placeholder="Objet" />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="sr-only">Écrivez votre texte</span>
        <textarea
          name="message"
          required
          maxLength={5000}
          rows={6}
          aria-label="Écrivez votre texte"
          className="contact-field block h-[276px] w-full resize-y border-0 bg-[#eef2f4] px-[25px] pt-[41px] text-[16px] leading-[30px] text-[#595a5c] placeholder:text-[#595a5c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056c8f]"
          placeholder="Écrivez votre texte"
        />
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="metco-btn metco-btn--blue mx-auto mt-[50px] flex h-[55px] w-[247px] items-center justify-center bg-[#011a23] text-[20px] font-medium normal-case text-white disabled:opacity-60"
      >
        {status === 'sending' ? 'Envoi…' : 'Envoyer'}
      </button>

      <p className="mt-5 text-center text-[14px] leading-6 text-[#595a5c]">
        Vos informations servent uniquement à répondre à votre demande.{' '}
        <Link href="/mentions-legales" className="underline underline-offset-2 hover:text-[#056c8f]">En savoir plus</Link>
      </p>

      <div role="status" aria-live="polite">
        {status === 'sent' && (
          <p className="mt-5 text-center text-[15px] font-semibold text-green-700">
            Message envoyé avec succès. Nous vous répondrons sous 24h.
          </p>
        )}
        {status === 'error' && (
          <p className="mt-5 text-center text-[15px] font-semibold text-red-700">
            Une erreur est survenue. Veuillez réessayer ou nous écrire à contact@metco237.com.
          </p>
        )}
      </div>
    </form>
  )
}
