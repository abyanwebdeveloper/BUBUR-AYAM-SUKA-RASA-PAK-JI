import { useEffect } from 'react';
import { categories } from '../../shared/menu.js';
import { buildFaqs } from './FaqSection.jsx';

const SCRIPT_ID = 'sukarasa-jsonld';

/**
 * Menyisipkan data terstruktur Schema.org (Restaurant, Menu, FAQPage)
 * yang isinya selalu mengikuti data menu dan info toko terbaru.
 */
export default function SeoJsonLd({ items, info }) {
  useEffect(() => {
    const origin = window.location.origin;
    const absolute = (path) => (path?.startsWith('/') ? `${origin}${path}` : path);

    const menuSections = categories
      .map((category) => ({
        '@type': 'MenuSection',
        name: category.label,
        hasMenuItem: items
          .filter((item) => item.category === category.id)
          .map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            ...(item.image ? { image: absolute(item.image) } : {}),
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'IDR',
            },
          })),
      }))
      .filter((section) => section.hasMenuItem.length > 0);

    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Restaurant',
          '@id': `${origin}/#restaurant`,
          name: info.brand,
          alternateName: info.shortName,
          description: info.tagline,
          url: `${origin}/`,
          telephone: info.whatsapp ? `+${String(info.whatsapp).replace(/\D/g, '')}` : undefined,
          image: absolute('/images/bubur-ayam-putih.jpg'),
          logo: absolute('/images/logo-bubur.jpg'),
          servesCuisine: ['Indonesia', 'Bubur Ayam'],
          priceRange: 'Rp',
          hasMenu: {
            '@type': 'Menu',
            name: `Menu ${info.shortName}`,
            hasMenuSection: menuSections,
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${origin}/#faq`,
          mainEntity: buildFaqs(info).map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: entry.answer,
            },
          })),
        },
      ],
    };

    let script = document.getElementById(SCRIPT_ID);
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);

    return () => {
      script?.remove();
    };
  }, [items, info]);

  return null;
}
