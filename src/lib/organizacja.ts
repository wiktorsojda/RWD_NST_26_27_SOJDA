// Wspólny blok JSON-LD: Organization ze strony głównej + opis konkretnej strony (WebPage).
// Każda strona dostaje własną nazwę i adres, więc JSON-LD nie jest kopią 1:1 (K3).

export const SITE = 'https://wiktorsojda.github.io/RWD_NST_26_27_SOJDA/';

export const ORGANIZACJA = {
  '@type': 'Organization',
  '@id': SITE + '#organizacja',
  name: 'Slow Burn Roastery',
  url: SITE,
  logo: SITE + 'img/logo.png',
  email: 'kontakt@slowburnroastery.pl',
  telephone: '+48 999 999 999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ul. Zabłocie 19',
    postalCode: '30-701',
    addressLocality: 'Kraków',
    addressCountry: 'PL',
  },
};

export function jsonLdStrony(nazwa: string, plik: string, opis: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZACJA,
      {
        '@type': 'WebPage',
        name: nazwa,
        description: opis,
        url: SITE + plik,
        inLanguage: 'pl-PL',
        isPartOf: { '@type': 'WebSite', name: 'Slow Burn Roastery', url: SITE },
        publisher: { '@id': SITE + '#organizacja' },
      },
    ],
  };
}
