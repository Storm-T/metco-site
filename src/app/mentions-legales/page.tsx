import type { Metadata } from 'next'
import Link from 'next/link'
import PageBanner from '@/components/PageBanner'
import SitePageShell from '@/components/SitePageShell'
import { organisation, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Mentions légales et confidentialité',
    description: 'Éditeur du site, hébergement et utilisation des données personnelles collectées par METCO.',
    path: '/mentions-legales',
  }),
  // Legal pages bring no search traffic; keep them out of results.
  robots: { index: false, follow: true },
}

/**
 * TODO avant la mise en ligne : remplacer chaque valeur entre crochets
 * (forme juridique, capital, directeur de publication, hébergeur).
 */
const legal = {
  company: 'METCO — Métallic Constructions',
  legalForm: '[Forme juridique et capital social à compléter]',
  rccm: 'CM-DLA-03-2026-B13-00015',
  niu: 'M012618352579F',
  publisher: '[Nom du directeur de la publication à compléter]',
  host: '[Nom, adresse et site web de l’hébergeur à compléter]',
}

const h2 = 'font-gobold mt-12 text-[24px] uppercase leading-tight text-[#011a23] first:mt-0'
const p = 'mt-4 text-[15px] leading-7 text-[#595a5c]'

export default function LegalPage() {
  return (
    <SitePageShell activePage="legal">
      <PageBanner title="Mentions légales" breadcrumb="Mentions légales" />
      <section className="px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[804px]">
          <h2 className={h2}>Éditeur du site</h2>
          <p className={p}>
            {legal.company}<br />
            {legal.legalForm}<br />
            RCCM : {legal.rccm} · NIU : {legal.niu}<br />
            Siège : {organisation.street}, {organisation.city}, Cameroun<br />
            Téléphone : <a className="text-[#056c8f] underline underline-offset-2" href="tel:+237698158692">+237 698 158 692</a>
            {' / '}<a className="text-[#056c8f] underline underline-offset-2" href="tel:+237676634160">+237 676 634 160</a><br />
            Email : <a className="text-[#056c8f] underline underline-offset-2" href={`mailto:${organisation.email}`}>{organisation.email}</a>
          </p>
          <p className={p}>Directeur de la publication : {legal.publisher}</p>

          <h2 className={h2}>Hébergement</h2>
          <p className={p}>{legal.host}</p>

          <h2 className={h2}>Propriété intellectuelle</h2>
          <p className={p}>
            Les textes, photographies, logos et éléments graphiques de ce site appartiennent à METCO ou sont utilisés avec
            l’accord de leurs auteurs. Toute reproduction, même partielle, nécessite l’autorisation écrite de METCO.
          </p>

          <h2 className={h2}>Données personnelles</h2>
          <p className={p}>
            Le formulaire de contact recueille votre nom, votre adresse email, votre numéro de téléphone (facultatif), l’objet
            et le contenu de votre message. Ces informations servent uniquement à répondre à votre demande et à assurer le
            suivi de votre projet. Elles ne sont ni vendues ni cédées à des tiers.
          </p>
          <p className={p}>
            Votre message nous est transmis par email via le service d’envoi Resend. Nous le conservons le temps nécessaire au
            traitement de votre demande et à la relation commerciale qui peut en découler.
          </p>
          <p className={p}>
            Vous pouvez à tout moment demander à consulter, corriger ou supprimer les informations vous concernant en écrivant
            à <a className="text-[#056c8f] underline underline-offset-2" href={`mailto:${organisation.email}`}>{organisation.email}</a>.
          </p>

          <h2 className={h2}>Cookies et services tiers</h2>
          <p className={p}>
            Ce site ne dépose pas de cookie publicitaire ni de mesure d’audience. La page{' '}
            <Link className="text-[#056c8f] underline underline-offset-2" href="/contact">Contact</Link> affiche une carte
            Google Maps : Google peut alors déposer ses propres cookies, selon sa politique de confidentialité. Les liens vers
            Facebook, Instagram et TikTok ouvrent ces services, soumis à leurs propres conditions.
          </p>
        </div>
      </section>
    </SitePageShell>
  )
}
