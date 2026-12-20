# Site vitrine METCO

Site de METCO — Métallic Constructions (Douala, Cameroun), construit avec Next.js 16, React 19 et Tailwind CSS 4.

## Développement

```bash
npm ci
npm run dev    # http://localhost:3000
npm run lint
npm run build
```

## Où modifier le contenu

- Services, réalisations, FAQ, liste des articles, galerie : `src/lib/site-content.ts`
- Texte des articles du blog : `src/lib/article-bodies.ts`
- Liens réseaux sociaux : `src/lib/socials.ts`
- Coordonnées et référencement (SEO) : `src/lib/seo.ts`
- Mentions légales : `src/app/mentions-legales/page.tsx` (valeurs entre crochets à compléter)

## Formulaire de contact

`src/app/api/contact/route.ts` envoie les messages à contact@metco237.com via [Resend](https://resend.com).
Variables d'environnement : `RESEND_API_KEY` et `RESEND_FROM_EMAIL` (adresse d'un domaine vérifié dans Resend).

## Déploiement

Le site est hébergé sur [Vercel](https://vercel.com), relié au dépôt GitHub : chaque push sur `main` met le site
en ligne, et chaque pull request reçoit une adresse de prévisualisation.
Variables d'environnement à définir dans Vercel (Settings → Environment Variables) :
`NEXT_PUBLIC_SITE_URL` (https://metco237.com), `RESEND_API_KEY`, `RESEND_FROM_EMAIL`.

Le domaine metco237.com reste chez LWS, ainsi que les boîtes mail : seuls les enregistrements DNS du site
(`@` et `www`) pointent vers Vercel. Les enregistrements MX, SPF, DKIM et `mail` ne doivent pas être modifiés.
