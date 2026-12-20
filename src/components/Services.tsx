import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Cylinder, DoorOpen, Factory, Fence, Hammer, HardHat, Layers, Warehouse, type LucideIcon } from 'lucide-react'
import { services, type ServiceIcon } from '@/lib/site-content'

const icons: Record<ServiceIcon, LucideIcon> = {
  pergola: Fence,
  portail: DoorOpen,
  charpente: Warehouse,
  couverture: Layers,
  tuyauterie: Factory,
  chaudronnerie: Cylinder,
  'main-doeuvre': HardHat,
  metallerie: Hammer,
}

type Card = { title: string; image: string; imageAlt: string; Icon: LucideIcon; href: string }

const cards: Card[] = services.map((service) => ({
  title: service.title,
  image: service.image,
  imageAlt: service.imageAlt,
  Icon: icons[service.icon],
  href: `/services/${service.slug}`,
}))

/**
 * `headingLevel` keeps the document outline intact: with the block heading hidden the
 * cards become the first headings under the page h1, so they must be h2, not h3.
 */
export default function Services({ showHeading = true }: { showHeading?: boolean }) {
  const CardTitle = showHeading ? 'h3' : 'h2'

  return (
    <section id="services" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1024px]">
        {showHeading && (
          <>
            <p className="mb-4 text-center text-[16px] font-bold uppercase text-[#056c8f]">NOS EXPERTISES</p>
            <h2 className="font-gobold mx-auto mb-4 max-w-[631px] text-center text-[clamp(2rem,4vw,2.5rem)] uppercase leading-tight text-[#011a23]">
              Des solutions métalliques adaptées à chaque projet
            </h2>
          </>
        )}
        <p className="mx-auto mb-10 max-w-[585px] text-center text-[15px] leading-[1.6] text-[#595a5c] sm:mb-12 sm:text-[16px] sm:leading-[25px]">
          De la conception à la réalisation, METCO mobilise son expertise technique pour répondre aux exigences des projets de construction, d&apos;infrastructure et d&apos;industrie.
        </p>

        {/* Six tracks on large screens, two per card, so an incomplete last row can sit centred. */}
        <div className="grid grid-cols-1 gap-x-[47px] gap-y-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-y-[52px]">
          {cards.map((card, index) => (
            <ServiceCard key={card.href} card={card} CardTitle={CardTitle} className={cardPlacement(index, cards.length)} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Centres the cards of an incomplete last row (one left over on two columns, one or two on three). */
function cardPlacement(index: number, total: number) {
  const classes = ['lg:col-span-2']
  const lastRowStart = total - (total % 3)
  if (total % 3 === 1 && index === total - 1) classes.push('lg:col-start-3')
  if (total % 3 === 2 && index === lastRowStart) classes.push('lg:col-start-2')
  if (total % 2 === 1 && index === total - 1) classes.push('sm:col-span-2 sm:mx-auto sm:w-[calc(50%-23.5px)] lg:mx-0 lg:w-auto')
  return classes.join(' ')
}

function ServiceCard({ card, CardTitle, className }: { card: Card; CardTitle: 'h2' | 'h3'; className: string }) {
  return (
    <Link href={card.href} className={`service-card group block ${className}`}>
      <div className="service-card__thumb relative aspect-[310/228] overflow-hidden">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc((100vw - 52px) / 2), 310px"
          className="service-card__img object-cover"
        />
        <span className="service-card__link absolute bottom-0 left-0 z-10 flex h-[52px] w-[68px] items-center justify-center bg-white text-[#011a23]">
          <ArrowRight size={22} aria-hidden="true" />
        </span>
      </div>

      <div className="service-card__content relative z-[1] flex min-h-[72px] items-stretch bg-white">
        <div className="service-card__icon flex w-[68px] shrink-0 items-center justify-center bg-[#011a23] text-white">
          <card.Icon size={30} aria-hidden="true" />
        </div>
        <CardTitle className="service-card__title flex items-center px-4 text-[15px] font-bold uppercase leading-[1.25] text-[#011a23] sm:text-[16px]">
          {card.title}
        </CardTitle>
      </div>
    </Link>
  )
}
