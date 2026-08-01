import site, { type HoursEntry } from '../config/site';

const DAY_SCHEMA: Record<HoursEntry['day'], string> = {
  lundi: 'Monday',
  mardi: 'Tuesday',
  mercredi: 'Wednesday',
  jeudi: 'Thursday',
  vendredi: 'Friday',
  samedi: 'Saturday',
  dimanche: 'Sunday',
};

function openingHoursSpecification(hours: HoursEntry[]) {
  const specs: Array<{
    '@type': 'OpeningHoursSpecification';
    dayOfWeek: string;
    opens: string;
    closes: string;
  }> = [];

  for (const entry of hours) {
    if (entry.closed) continue;
    const day = DAY_SCHEMA[entry.day];
    if (entry.opens && entry.closes) {
      specs.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: entry.opens,
        closes: entry.closes,
      });
    }
    if (entry.opensDinner && entry.closesDinner) {
      specs.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: entry.opensDinner,
        closes: entry.closesDinner,
      });
    }
  }

  return specs;
}

export function restaurantJsonLd() {
  const { address, geo, seo } = site;

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.businessName,
    description: site.shortDescription,
    image: `${seo.siteUrl}/images/hero.jpg`,
    url: seo.siteUrl,
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    servesCuisine: site.cuisineType,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      postalCode: address.postalCode,
      addressRegion: address.region,
      addressCountry: address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: geo.lat,
      longitude: geo.lng,
    },
    openingHoursSpecification: openingHoursSpecification(site.hours),
  };
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, '')}`;
}

export function waHref(whatsapp: string) {
  return `https://wa.me/${whatsapp.replace(/\D/g, '')}`;
}

export function dayLabel(day: HoursEntry['day']) {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

/** Title SEO local imposé : « [Nom] — [type] à [Ville] » (+ suffixe page). */
export function seoTitle(page: 'home' | 'carte' | 'contact' = 'home') {
  const type =
    site.cuisineType.charAt(0).toUpperCase() + site.cuisineType.slice(1);
  const base = `${site.businessName} — ${type} à ${site.city}`;
  if (page === 'carte') return `${base} | Carte`;
  if (page === 'contact') return `${base} | Contact`;
  return base;
}
