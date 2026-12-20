import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowRight, ChevronRight } from 'lucide-react'
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd'
import PageBanner from '@/components/PageBanner'
import { pageMetadata, siteUrl } from '@/lib/seo'
import SitePageShell from '@/components/SitePageShell'
import { articles, projects, services } from '@/lib/site-content'

export const instant = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return { title: 'Service introuvable', robots: { index: false, follow: true } }

  return pageMetadata({
    title: `${service.title} à Douala`,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image,
  })
}

export default async function ServiceDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()

  const relatedProjects = service.projectSlugs.flatMap((projectSlug) => projects.filter((project) => project.slug === projectSlug))
  const relatedArticle = articles.find((article) => article.slug === service.articleSlug)

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    url: `${siteUrl}/services/${service.slug}`,
    image: `${siteUrl}${service.image}`,
    provider: { '@id': `${siteUrl}/#organisation` },
    areaServed: { '@type': 'Country', name: 'Cameroun' },
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <SitePageShell activePage="services">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Services', path: '/services' }, { name: service.title, path: `/services/${service.slug}` }])} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <PageBanner title={service.title} breadcrumb={service.title} parent={{ label: 'Services', href: '/services' }} />
      <section className="px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1024px] grid-cols-1 items-start gap-10 lg:grid-cols-[285px_minmax(0,1fr)] lg:gap-12">
          {/* The content comes first on phones; the side column only moves left from lg up. */}
          <article className="min-w-0 lg:col-start-2 lg:row-start-1">
            <div className="relative mb-8 aspect-[1.55] overflow-hidden bg-[#eef2f4]">
              <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 700px" className="zoom-media object-cover" />
            </div>
            <p className="mb-3 text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#056c8f]">{service.eyebrow}</p>
            <h2 className="font-gobold mb-5 text-[28px] uppercase leading-tight text-[#011a23] md:text-[36px]">{service.headline}</h2>
            <div className="space-y-4 text-[16px] leading-7 text-[#595a5c]">
              {service.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <h3 className="font-gobold mt-10 text-[22px] uppercase text-[#011a23]">{service.offerTitle}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {service.offer.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-[#011a23]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-[#056c8f] text-[11px] text-white" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="my-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {service.highlights.map(([title, description]) => (
                <div key={title} className="lift-card bg-[#eef2f4] p-5">
                  <h3 className="text-[14px] font-extrabold uppercase leading-tight text-[#011a23]">{title}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#595a5c]">{description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {service.gallery.map(([image, alt]) => (
                <div key={image} className="relative aspect-[1.3] overflow-hidden"><Image src={image} alt={alt} fill sizes="(max-width: 640px) 50vw, 340px" className="zoom-media object-cover" /></div>
              ))}
            </div>

            <div className="mt-10 space-y-2">
              <h3 className="font-gobold mb-4 text-[22px] uppercase text-[#011a23]">Questions fréquentes</h3>
              {service.faq.map(([question, answer]) => (
                <details key={question} className="group bg-[#eef2f4]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-bold text-[#011a23] marker:hidden">{question}<span className="grid size-7 shrink-0 place-items-center bg-white text-[18px] transition-colors group-open:bg-[#056c8f] group-open:text-white" aria-hidden="true">+</span></summary>
                  <p className="px-5 pb-5 text-[15px] leading-7 text-[#595a5c]">{answer}</p>
                </details>
              ))}
            </div>
          </article>

          <aside className="space-y-7 lg:sticky lg:top-[130px] lg:col-start-1 lg:row-start-1">
            <div className="bg-[#056c8f] p-5 text-white">
              <h2 className="font-gobold mb-4 text-[20px] uppercase">Nos services</h2>
              <nav aria-label="Nos services" className="space-y-1">
                {services.map((item) => (
                  <Link key={item.slug} href={`/services/${item.slug}`} aria-current={item.slug === service.slug ? 'page' : undefined} className={`flex min-h-[44px] items-center justify-between gap-2 px-3 py-2 text-[13px] font-extrabold uppercase leading-tight transition-colors ${item.slug === service.slug ? 'bg-[#011a23] text-white' : 'bg-white text-[#011a23] hover:bg-[#d9edf2]'}`}>
                    {item.title}<ChevronRight size={16} aria-hidden="true" className="shrink-0" />
                  </Link>
                ))}
              </nav>
            </div>
            <div className="bg-[#011a23] p-6 text-white">
              <p className="font-gobold text-[25px] uppercase leading-[1.05]">Votre projet mérite une solution à sa mesure.</p>
              <Link href="/contact" className="metco-btn mt-5 inline-flex items-center justify-center bg-[#056c8f] font-bold text-white">Demander un devis</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#eef2f4] px-5 py-16 md:min-h-[554px] md:px-8 md:py-[58px]">
        <div className="mx-auto grid max-w-[1024px] grid-cols-1 items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="relative min-h-[340px] overflow-hidden bg-[#011a23] md:h-[420px]">
            <Image src={service.approach.image} alt={service.approach.imageAlt} fill sizes="(max-width: 1024px) 100vw, 500px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#011a23]/60 to-transparent" />
            <span className="absolute bottom-5 left-5 bg-[#056c8f] px-4 py-3 text-[13px] font-extrabold uppercase tracking-wide text-white">{service.approach.label}</span>
          </div>
          <div>
            <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#056c8f]">Notre façon de travailler</p>
            <h2 className="font-gobold mt-3 text-[28px] uppercase leading-tight text-[#011a23] md:text-[36px]">{service.approach.title}</h2>
            {service.approach.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={`${index === 0 ? 'mt-5' : 'mt-4'} text-[16px] leading-7 text-[#595a5c]`}>{paragraph}</p>
            ))}
            <ul className="mt-6 space-y-3 text-[14px] font-extrabold uppercase text-[#011a23]">
              {service.approach.points.map((point) => <li key={point} className="flex items-center gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#056c8f] text-white" aria-hidden="true">✓</span>{point}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {(relatedProjects.length > 0 || relatedArticle) && (
        <section className="px-5 pt-16 md:px-8 md:pt-20">
          <div className="mx-auto max-w-[1024px]">
            <h2 className="font-gobold mb-8 text-[28px] uppercase leading-tight text-[#011a23] md:text-[34px]">Pour aller plus loin</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <Link key={project.slug} href={`/projects/${project.slug}`} className="lift-card group block bg-[#eef2f4]">
                  <div className="relative aspect-[1.45] overflow-hidden"><Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, 320px" className="zoom-media object-cover" /></div>
                  <div className="p-5">
                    <p className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#056c8f]">Réalisation</p>
                    <h3 className="mt-2 flex items-center justify-between gap-3 text-[17px] font-bold uppercase text-[#011a23]">{project.title}<ArrowRight size={18} aria-hidden="true" className="shrink-0" /></h3>
                  </div>
                </Link>
              ))}
              {relatedArticle && (
                <Link href={`/blog/${relatedArticle.slug}`} className="lift-card group block bg-[#eef2f4]">
                  <div className="relative aspect-[1.45] overflow-hidden"><Image src={relatedArticle.image} alt={relatedArticle.title} fill sizes="(max-width: 640px) 100vw, 320px" className="zoom-media object-cover" /></div>
                  <div className="p-5">
                    <p className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#056c8f]">À lire sur le blog</p>
                    <h3 className="mt-2 flex items-start justify-between gap-3 text-[17px] font-bold leading-snug text-[#011a23]">{relatedArticle.title}<ArrowRight size={18} aria-hidden="true" className="mt-1 shrink-0" /></h3>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-16 md:min-h-[403px] md:px-8 md:py-20">
        <div className="mx-auto flex max-w-[820px] flex-col items-center justify-center text-center">
          <p className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#056c8f]">{service.title}</p>
          <h2 className="font-gobold mt-3 text-[27px] uppercase leading-tight text-[#011a23] md:text-[34px]">{service.cta.title}</h2>
          <p className="mt-4 text-[16px] leading-7 text-[#595a5c]">{service.cta.text}</p>
          <Link href="/contact" className="metco-btn metco-btn--blue mt-6 inline-flex items-center justify-center bg-[#011a23] font-extrabold uppercase text-white">Demander un devis</Link>
        </div>
      </section>
    </SitePageShell>
  )
}
