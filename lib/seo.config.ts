export const defaultSEO = {
  defaultTitle: 'BongClock - Your Company Name',
  titleTemplate: '%s | BongClock',
  description: 'Your company description here. Add a compelling description of your business, products, or services.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  openGraph: {
    type: 'website' as const,
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
    siteName: 'BongClock',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BongClock',
      },
    ],
  },
  twitter: {
    handle: '@yourhandle',
    site: '@yourhandle',
    cardType: 'summary_large_image' as const,
  },
};

