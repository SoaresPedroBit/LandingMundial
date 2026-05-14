// JSON-LD schema da Mundial Peças — usado pelo Layout.astro.
// TODO: substituir os campos "(definir)" e telefone "+554500000000" pelos dados reais.

export function buildLocalBusinessSchema(siteUrl: string) {
  const baseUrl = siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoPartsStore',
    name: 'Mundial Peças',
    description:
      'Loja de auto peças em Foz do Iguaçu há 20 anos. Atendimento direto com vendedores via WhatsApp.',
    url: baseUrl,
    image: `${baseUrl}/og-image.png`,
    telephone: '+554535286666',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'R. Di Cavalcante, 1793 - Portes',
      addressLocality: 'Foz do Iguaçu',
      addressRegion: 'PR',
      postalCode: '85864-290',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -25.5127052,
      longitude: -54.5883751,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '12:00',
      },
    ],
    sameAs: ['https://instagram.com/mundial.pecas.foz'],
  };
}
