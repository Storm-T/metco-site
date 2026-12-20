import { NextResponse } from 'next/server'
import { Resend } from 'resend'

let _resend: Resend | undefined
function resend() {
  return (_resend ??= new Resend(process.env.RESEND_API_KEY))
}

const esc = (s: unknown) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Longest value accepted per field: keeps oversized or abusive submissions out of the mailbox. */
const MAX_LENGTH = { name: 200, email: 254, phone: 50, subject: 200, message: 5000 } as const

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Données invalides.' }, { status: 400 })
  }
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Données invalides.' }, { status: 400 })
  }

  const { name, email, phone, subject, message, website } = body as Record<string, unknown>

  // Honeypot: the field is hidden from people, so only bots fill it. Pretend it worked.
  if (typeof website === 'string' && website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  if (
    typeof name !== 'string' || typeof email !== 'string' ||
    typeof subject !== 'string' || typeof message !== 'string' ||
    (phone != null && typeof phone !== 'string')
  ) {
    return NextResponse.json({ error: 'Données invalides.' }, { status: 400 })
  }

  if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
    return NextResponse.json({ error: 'Champs obligatoires manquants.' }, { status: 400 })
  }

  if (
    name.length > MAX_LENGTH.name || email.length > MAX_LENGTH.email ||
    (phone ?? '').length > MAX_LENGTH.phone || subject.length > MAX_LENGTH.subject ||
    message.length > MAX_LENGTH.message
  ) {
    return NextResponse.json({ error: 'Message trop long.' }, { status: 400 })
  }

  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 })
  }

  const { error } = await resend().emails.send({
    from: `METCO Site <${process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'}>`,
    to: ['contact@metco237.com'],
    replyTo: email,
    // The subject line is plain text: strip line breaks instead of HTML-escaping.
    subject: `Demande METCO — ${subject.replace(/[\r\n]+/g, ' ').trim()}`,
    html: [
      `<p><strong>Nom :</strong> ${esc(name)}</p>`,
      `<p><strong>Email :</strong> ${esc(email)}</p>`,
      phone ? `<p><strong>Téléphone :</strong> ${esc(phone)}</p>` : '',
      `<p><strong>Objet :</strong> ${esc(subject)}</p>`,
      `<hr />`,
      `<p>${esc(message).replace(/\n/g, '<br />')}</p>`,
    ].join('\n'),
  })

  if (error) {
    console.error('Resend error:', JSON.stringify(error))
    return NextResponse.json({ error: "Échec de l'envoi." }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
