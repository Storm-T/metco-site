import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageBanner from '@/components/PageBanner'
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd'
import SitePageShell from '@/components/SitePageShell'
import { pageMetadata, siteUrl } from '@/lib/seo'
import { articleBodies } from '@/lib/article-bodies'
import { articles } from '@/lib/site-content'

const MOIS: Record<string, string> = {
  JANV: '01', FEVR: '02', MARS: '03', AVRIL: '04', MAI: '05', JUIN: '06',
  JUIL: '07', AOUT: '08', SEPT: '09', OCT: '10', NOV: '11', DEC: '12',
}

/** Turns the card's split date ("20" / "SEPT" / "2026") into a machine-readable one. */
function isoDate(article: (typeof articles)[number]) {
  const mois = MOIS[article.month.toUpperCase()] ?? '01'
  return `${article.year}-${mois}-${String(article.date).padStart(2, '0')}`
}

export const instant = false

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((item) => item.slug === slug)
  if (!article) return { title: 'Article introuvable', robots: { index: false, follow: true } }

  return pageMetadata({
    title: article.title,
    description: articleBodies[article.slug]?.summary ?? `${article.title} — conseils et repères techniques par METCO, spécialiste de la construction métallique à Douala.`,
    path: `/blog/${article.slug}`,
    image: article.image,
    type: 'article',
  })
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articles.find((item) => item.slug === slug)
  if (!article || !articleBodies[article.slug]) notFound()

  const published = isoDate(article)
  const body = articleBodies[article.slug]

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: body.summary,
    datePublished: published,
    dateModified: published,
    image: `${siteUrl}${article.image}`,
    articleSection: article.category,
    url: `${siteUrl}/blog/${article.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${article.slug}` },
    author: { '@id': `${siteUrl}/#organisation` },
    publisher: { '@id': `${siteUrl}/#organisation` },
  }

  return (
    <SitePageShell activePage="blog">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Blog', path: '/blog' }, { name: article.title, path: `/blog/${article.slug}` }])} />
      <JsonLd data={articleJsonLd} />
      <PageBanner title={article.title} breadcrumb={article.title} parent={{ label: 'Blog', href: '/blog' }} />
      <section className="px-5 pb-0 pt-14 md:px-8 md:pb-0 md:pt-[121px]">
        <div className="mx-auto grid max-w-[1024px] grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_270px]">
          <article>
            <div className="relative aspect-[1.75] overflow-hidden bg-[#eef2f4]">
              <Image src={article.image} alt={article.title} fill priority sizes="(max-width: 1024px) 100vw, 730px" className="object-cover" />
              <time dateTime={published} className="absolute bottom-0 left-0 flex">
                <span className="grid size-12 place-items-center bg-[#056c8f] text-[22px] font-bold text-white">{article.date}</span>
                <span className="flex h-12 w-[54px] flex-col items-center justify-center bg-[#011a23] text-[11px] font-bold leading-tight text-white"><span>{article.month}</span><span>{article.year}</span></span>
              </time>
            </div>
            <div className="mt-6 flex flex-wrap gap-5 border-b border-slate-200 pb-4 text-[12px] font-extrabold uppercase tracking-wide text-[#66747a]"><span>Par METCO</span><span className="text-[#056c8f]">{article.category}</span><span>Actualités & conseils</span></div>
            <h2 className="font-gobold mt-6 text-[29px] uppercase leading-tight text-[#011a23] md:text-[36px]">{article.title}</h2>
            <p className="mt-5 text-[15px] leading-7 text-[#595a5c]">{body.intro}</p>
            {body.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="font-gobold mt-8 text-[22px] uppercase text-[#011a23]">{section.heading}</h3>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className={`${index === 0 ? 'mt-3' : 'mt-4'} text-[15px] leading-7 text-[#595a5c]`}>{paragraph}</p>
                ))}
              </div>
            ))}
            <div className="mt-8 border-l-4 border-[#056c8f] bg-[#eef2f4] p-6 text-[16px] font-semibold leading-7 text-[#011a23]">{body.quote}</div>
            <p className="mt-6 text-[15px] leading-7 text-[#595a5c]">Vous préparez un projet ? <Link href="/contact" className="font-bold text-[#056c8f] underline decoration-[#056c8f]/40 underline-offset-4 hover:text-[#011a23]">Parlez-en avec notre équipe.</Link></p>
          </article>
          <aside className="space-y-7 lg:sticky lg:top-[130px]">
            <div className="bg-[#eef2f4] p-6">
              <h3 className="text-[20px] font-bold uppercase text-[#011a23]">Derniers articles</h3>
              <div className="mt-5 space-y-4">
                {articles.filter((item) => item.slug !== article.slug).map((item) => (
                  <Link key={item.slug} href={`/blog/${item.slug}`} className="group flex gap-3 border-b border-slate-300 pb-4 last:border-0 last:pb-0">
                    <span className="relative block size-[72px] shrink-0 overflow-hidden"><Image src={item.image} alt="" fill sizes="72px" className="object-cover transition-transform duration-500 group-hover:scale-105" /></span>
                    <span className="text-[13px] font-bold uppercase leading-[1.35] text-[#011a23] transition-colors group-hover:text-[#056c8f]">{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="bg-[#011a23] p-6 text-white"><p className="text-[12px] font-extrabold uppercase tracking-[0.15em] text-[#54bad5]">À votre écoute</p><p className="font-gobold mt-3 text-[24px] uppercase leading-tight">Besoin d’un accompagnement technique ?</p><Link href="/contact" className="metco-btn mt-5 inline-flex items-center justify-center bg-[#056c8f] font-bold text-white">Nous contacter</Link></div>
          </aside>
        </div>
      </section>
    </SitePageShell>
  )
}
