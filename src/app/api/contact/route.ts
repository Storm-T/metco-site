import { NextResponse } from 'next/server'
import { Resend } from 'resend'

let _resend: Resend | undefined
function resend() {
  return (_resend ??= new Resend(process.env.RESEND_API_KEY))
}

const esc = (s: unknown) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(request: Request) {
  const body = await request.json()
  const { name, email, phone, subject, message } = body as {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
  }

  if (
    typeof name !== 'string' || typeof email !== 'string' ||
    typeof subject !== 'string' || typeof message !== 'string' ||
    (phone != null && typeof phone !== 'string')
  ) {
    return NextResponse.json({ error: 'Données invalides.' }, { status: 400 })
  }

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: 'Champs obligatoires manquants.' }, { status: 400 })
  }

  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 })
  }

  const { error } = await resend().emails.send({
    from: `METCO Site <${process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'}>`,
    to: ['contact@metco237.com'],
    replyTo: email,
    subject: `Demande METCO — ${esc(subject)}`,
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
