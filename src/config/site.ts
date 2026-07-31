/**
 * CONFIGURATION UNIQUE DU SITE
 * ------------------------------
 * Modifiez UNIQUEMENT ce fichier (+ remplacez les images dans /public/images)
 * pour décliner le template pour un autre restaurant.
 *
 * Convention images (ne jamais mettre de chemins ici) :
 *   public/images/logo.png
 *   public/images/hero.jpg
 *   public/images/about.jpg
 *   public/images/dish-1.jpg … dish-6.jpg
 */

export type DayKey =
  | 'lundi'
  | 'mardi'
  | 'mercredi'
  | 'jeudi'
  | 'vendredi'
  | 'samedi'
  | 'dimanche';

export type HoursEntry = {
  day: DayKey;
  /** Ex. "12:00–14:30 · 19:00–22:30" ou "Fermé" */
  hours: string;
  /** ISO 8601 time ranges for schema.org, empty if closed */
  opens?: string;
  closes?: string;
  opensDinner?: string;
  closesDinner?: string;
  closed?: boolean;
};

export type Dish = {
  name: string;
  description: string;
  price: string;
  /** Slot image 1–6 → public/images/dish-{n}.jpg. Omettre si pas de photo. */
  imageSlot?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Affiché en page d'accueil (max 6 recommandés) */
  featured?: boolean;
};

export type MenuCategory = {
  name: string;
  dishes: Dish[];
};

export type Testimonial = {
  firstName: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type PageSeo = {
  title: string;
  description: string;
};

export type SiteConfig = {
  businessName: string;
  /** Type de cuisine — utilisé dans les titles SEO */
  cuisineType: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  city: string;
  priceRange: string;

  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    postalCode: string;
    city: string;
    region: string;
    country: string;
  };
  geo: {
    lat: number;
    lng: number;
  };
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;

  hours: HoursEntry[];

  design: {
    colors: {
      primary: string;
      accent: string;
      background: string;
      text: string;
    };
    fonts: {
      display: string;
      body: string;
      /** Google Fonts family query, ex. "Fraunces:wght@400;600;700" */
      displayGoogle: string;
      bodyGoogle: string;
    };
  };

  menu: MenuCategory[];
  testimonials: Testimonial[];
  social: SocialLink[];

  seo: {
    siteUrl: string;
    home: PageSeo;
    carte: PageSeo;
    contact: PageSeo;
  };
};

const site: SiteConfig = {
  businessName: 'Chez Rosa',
  cuisineType: 'méditerranéen',
  tagline: 'La Méditerranée au cœur de Lyon',
  shortDescription:
    'Restaurant méditerranéen à Lyon : cuisine de saison, produits frais et ambiance chaleureuse au Presqu’île.',
  longDescription:
    'Chez Rosa, on cuisine comme à la maison — avec le soleil en plus. Huile d’olive de première pression, herbes du marché, poissons du jour et légumes de producteurs locaux. Notre salle, lumineuse et sans chichi, accueille déjeuners pressés comme dîners entre amis. Venez pour le mezzé, restez pour le dessert.',
  city: 'Lyon',
  priceRange: '€€',

  phone: '+33478214567',
  phoneDisplay: '04 78 21 45 67',
  whatsapp: '33478214567',
  email: 'bonjour@chezrosa-lyon.fr',
  address: {
    street: '18 rue Mercière',
    postalCode: '69002',
    city: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    country: 'FR',
  },
  geo: {
    lat: 45.7631,
    lng: 4.8320,
  },
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.2!2d4.8320!3d45.7631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDQ1JzQ3LjIiTiA0wrA0OSc1NS4yIkU!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=45.7631,4.8320',

  hours: [
    { day: 'lundi', hours: 'Fermé', closed: true },
    {
      day: 'mardi',
      hours: '12:00–14:30 · 19:00–22:30',
      opens: '12:00',
      closes: '14:30',
      opensDinner: '19:00',
      closesDinner: '22:30',
    },
    {
      day: 'mercredi',
      hours: '12:00–14:30 · 19:00–22:30',
      opens: '12:00',
      closes: '14:30',
      opensDinner: '19:00',
      closesDinner: '22:30',
    },
    {
      day: 'jeudi',
      hours: '12:00–14:30 · 19:00–22:30',
      opens: '12:00',
      closes: '14:30',
      opensDinner: '19:00',
      closesDinner: '22:30',
    },
    {
      day: 'vendredi',
      hours: '12:00–14:30 · 19:00–23:00',
      opens: '12:00',
      closes: '14:30',
      opensDinner: '19:00',
      closesDinner: '23:00',
    },
    {
      day: 'samedi',
      hours: '12:00–15:00 · 19:00–23:00',
      opens: '12:00',
      closes: '15:00',
      opensDinner: '19:00',
      closesDinner: '23:00',
    },
    { day: 'dimanche', hours: '12:00–15:00', opens: '12:00', closes: '15:00' },
  ],

  design: {
    colors: {
      primary: '#1C3D5A',
      accent: '#C4A35A',
      background: '#F7F8FA',
      text: '#1A1F2E',
    },
    fonts: {
      display: '"Fraunces", Georgia, serif',
      body: '"DM Sans", system-ui, sans-serif',
      displayGoogle: 'Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400',
      bodyGoogle: 'DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400',
    },
  },

  menu: [
    {
      name: 'Mezzés & entrées',
      dishes: [
        {
          name: 'Houmous maison',
          description: 'Pois chiches, tahini, citron confit, huile d’olive fruitée.',
          price: '8',
          imageSlot: 1,
          featured: true,
        },
        {
          name: 'Caviar d’aubergines',
          description: 'Aubergines rôties au four, ail doux, graines de grenade.',
          price: '9',
          imageSlot: 2,
          featured: true,
        },
        {
          name: 'Burrata & tomates anciennes',
          description: 'Basilic frais, vinaigre balsamique réduit, fleur de sel.',
          price: '14',
        },
        {
          name: 'Tartare de thon',
          description: 'Thon albacore, agrumes, avocat, chips de pita.',
          price: '16',
          imageSlot: 3,
          featured: true,
        },
      ],
    },
    {
      name: 'Plats',
      dishes: [
        {
          name: 'Dorade en croûte de sel',
          description: 'Légumes grillés, sauce vierge aux herbes du jardin.',
          price: '26',
          imageSlot: 4,
          featured: true,
        },
        {
          name: 'Agneau confit aux épices',
          description: 'Épaule mijotée 7 heures, couscous perlé, raisins secs.',
          price: '28',
          imageSlot: 5,
          featured: true,
        },
        {
          name: 'Risotto aux fruits de mer',
          description: 'Moules, crevettes, encornets, fumet de crustacés.',
          price: '24',
          imageSlot: 6,
          featured: true,
        },
        {
          name: 'Poulet mariné au citron',
          description: 'Cuisse rôtie, pommes de terre grenaille, zaatar.',
          price: '21',
        },
      ],
    },
    {
      name: 'Desserts',
      dishes: [
        {
          name: 'Baklava pistache',
          description: 'Feuilleté croustillant, miel de lavande, crème glacée vanille.',
          price: '9',
        },
        {
          name: 'Tiramisu rose',
          description: 'Mascarpone, eau de rose, café arabica, cacao amer.',
          price: '10',
        },
        {
          name: 'Salade de fruits frais',
          description: 'Fruits de saison, sirop de menthe, sorbet citron vert.',
          price: '8',
        },
        {
          name: 'Fondant chocolat olive',
          description: 'Cœur coulant, huile d’olive, fleur de sel, glace olive noire.',
          price: '11',
        },
      ],
    },
  ],

  testimonials: [
    {
      firstName: 'Camille',
      text: 'On a découvert Chez Rosa un mardi soir — table pleine, service fluide, et ce risotto aux fruits de mer… On y retourne déjà samedi.',
      rating: 5,
    },
    {
      firstName: 'Marc',
      text: 'Enfin un méditerranéen à Lyon qui ne joue pas la carte du pastiche. Produits soignés, assiettes généreuses, addition juste. Le mezzé à partager est parfait.',
      rating: 5,
    },
    {
      firstName: 'Léa',
      text: 'Ambiance douce, lumière belle, et le personnel connaît vraiment la carte. La dorade en croûte de sel vaut le détour à elle seule.',
      rating: 5,
    },
  ],

  social: [
    { label: 'Instagram', href: 'https://instagram.com/chezrosa.lyon' },
    { label: 'Facebook', href: 'https://facebook.com/chezrosalyon' },
  ],

  seo: {
    siteUrl: 'https://restaurant-vitrine-ten.vercel.app',
    home: {
      title: 'Chez Rosa — Restaurant méditerranéen à Lyon',
      description:
        'Chez Rosa, restaurant méditerranéen à Lyon Presqu’île. Cuisine de saison, mezzés, poissons et plats mijotés. Réservez ou passez nous voir rue Mercière.',
    },
    carte: {
      title: 'Carte — Chez Rosa, restaurant méditerranéen à Lyon',
      description:
        'Découvrez la carte de Chez Rosa à Lyon : mezzés, plats méditerranéens et desserts maison. Prix et spécialités du jour.',
    },
    contact: {
      title: 'Contact — Chez Rosa, restaurant méditerranéen à Lyon',
      description:
        'Contactez Chez Rosa à Lyon : téléphone, WhatsApp, adresse rue Mercière et horaires d’ouverture. Plan et itinéraire.',
    },
  },
};

export default site;
