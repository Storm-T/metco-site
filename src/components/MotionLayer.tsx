'use client'

import { useEffect } from 'react'

/**
 * Site-wide entrance choreography. On every page it picks the meaningful blocks inside
 * each section (heading group, cards, list rows, buttons, large pictures) and lets them
 * rise in one after another as they scroll into view.
 *
 * Groups run in priority order; a block is skipped when one of its ancestors or
 * descendants is already picked, so nothing animates twice. Sections that run their own
 * choreography ([data-reveal], the hero slider) or opt out with data-motion="off" are left alone.
 *
 * Mount it as the last child of each page, never in the root layout: the page renders
 * inside its own Suspense boundary, so only from there is its effect guaranteed to run
 * after the page's markup has hydrated. Touching that markup earlier is a hydration error.
 */
const GROUPS: { selector: string; variant?: 'image' }[] = [
  { selector: 'h1, h2, p:has(+ h2), h2 + p' },
  { selector: '.grid > *, [class*="space-y"] > *, ul > li, ol > li' },
  { selector: 'article > *, aside > *, h2 + div' },
  { selector: '.metco-btn' },
  { selector: 'img', variant: 'image' },
]

const STAGGER_MS = 90
const MAX_STAGGER_STEPS = 6

/** Sections already handled, kept off the DOM so React's markup stays untouched. */
const scanned = new WeakSet<HTMLElement>()

export default function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const pending: HTMLElement[] = []
    let observer: IntersectionObserver | undefined

    const play = (node: HTMLElement, delay = 0) => {
      node.style.setProperty('--motion-delay', `${delay}ms`)
      node.classList.add('motion-in')
      observer?.unobserve(node)
    }

    // Wait one frame so the freshly rendered page has its final layout.
    const frame = requestAnimationFrame(() => {
      const viewport = window.innerHeight
      const scopes = Array.from(document.querySelectorAll<HTMLElement>('main section, footer')).filter(
        (scope) =>
          !scanned.has(scope) &&
          !scope.querySelector('.hero-slide, [data-reveal], [data-motion="off"]') &&
          !scope.closest('[data-motion="off"]'),
      )

      const picked: HTMLElement[] = []
      const overlaps = (node: HTMLElement) => picked.some((other) => other.contains(node) || node.contains(other))

      scopes.forEach((scope) => {
        scanned.add(scope)

        GROUPS.forEach(({ selector, variant }) => {
          scope.querySelectorAll<HTMLElement>(selector).forEach((match) => {
            // A picture animates through its frame, not the bare <img>.
            const node = variant === 'image' ? match.parentElement : match
            if (!node || !scope.contains(node) || node === scope) return
            // Titles inside a card move with their card.
            if (/^H\d$/.test(node.tagName) && node.closest('a')) return
            if (overlaps(node)) return

            const rect = node.getBoundingClientRect()
            if (rect.height === 0 || rect.width === 0) return
            if (variant === 'image' && rect.height < 140) return
            // Too tall to read as one block: leave it for its own children.
            if (rect.height > viewport * 1.2) return

            picked.push(node)

            // Already on screen: never hide what the visitor is looking at.
            if (rect.top < viewport && rect.bottom > 0) return

            if (variant) node.dataset.motionVariant = variant
            node.classList.add('motion-pending')
            pending.push(node)
          })
        })
      })

      if (!pending.length) return

      observer = new IntersectionObserver(
        (entries) => {
          const entering = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target as HTMLElement)
            .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))

          // Blocks arriving together cascade in reading order.
          entering.forEach((node, index) => play(node, Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS))

          // A fast scroll can jump past a block between two frames: show anything already above.
          pending.forEach((node) => {
            if (!node.classList.contains('motion-in') && node.getBoundingClientRect().bottom < 0) play(node)
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      )

      pending.forEach((node) => observer?.observe(node))
    })

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      pending.forEach((node) => node.classList.add('motion-in'))
    }
  }, [])

  return null
}
