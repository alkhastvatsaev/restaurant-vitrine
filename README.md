# Template site vitrine restaurant

Site statique Astro + Tailwind, conçu pour être **décliné en 15 minutes** pour n’importe quel restaurant : un fichier de config + des images.

Démo placeholder : **Chez Rosa** — cuisine méditerranéenne à Lyon.

## Stack

- Astro (static)
- Tailwind CSS
- Aucun CMS, aucun tracker, JS minimal
- Déployable sur Vercel / Netlify / Cloudflare Pages

## Checklist de déclinaison (6 étapes)

### 1. Remplir la config

Éditez **un seul fichier** : [`src/config/site.ts`](src/config/site.ts)

- Identité (nom, tagline, descriptions, ville, type de cuisine)
- Contact (tél, WhatsApp, email, adresse, GPS, embeds Maps)
- Horaires jour par jour
- Design (couleurs CSS + 2 Google Fonts)
- Menu (catégories, plats, prix, slots image 1–6, `featured`)
- Témoignages & réseaux sociaux
- SEO (meta descriptions, `siteUrl`) — les `<title>` sont générés auto au format « Nom — type à Ville »

### 2. Remplacer les images

Déposez vos photos aux chemins **fixes** (ne changez pas les noms) :

| Fichier | Usage |
|---------|--------|
| `public/images/logo.png` | Logo header / favicon |
| `public/images/hero.jpg` | Hero plein écran + Open Graph |
| `public/images/about.jpg` | Section à propos |
| `public/images/dish-1.jpg` … `dish-6.jpg` | Plats (`imageSlot` dans la config) |

### 3. Installer

```bash
npm install
```

### 4. Prévisualiser

```bash
npm run dev
```

### 5. Build

```bash
npm run build
```

Le dossier `dist/` contient le site statique. Vérifiez `sitemap.xml` et `robots.txt`.

### 6. Déployer

- **Vercel** : import du repo → build `npm run build` → output `dist`
- **Netlify** : idem (`publish = dist`)
- **Cloudflare Pages** : framework Astro / output `dist`

Pensez à mettre à jour `seo.siteUrl` dans la config avec l’URL de production.

## Structure

```
src/
  config/site.ts      ← TOUTES les données métier
  components/         ← UI 100 % alimentée par la config
  layouts/BaseLayout.astro
  pages/              ← /, /carte, /contact, robots.txt
  utils/              ← chemins images fixes + JSON-LD
public/images/        ← convention d’images fixe
```

## Scripts

| Commande | Rôle |
|----------|------|
| `npm run dev` | Dev local |
| `npm run build` | Build statique |
| `npm run preview` | Prévisualiser le build |

## Licence

Usage libre pour vos clients / projets d’agence.
