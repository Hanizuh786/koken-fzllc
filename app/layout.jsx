import './globals.css';
import Navbar from '../components/Navbar';
import StickyCTA from '../components/StickyCTA';
import { site } from '../lib/data';

export const metadata = {
  metadataBase: new URL('https://koken-international.example'),
  title: {
    default: 'Koken International FZ LLC | FIVE SENSES Heat Not Burn Products UAE',
    template: '%s | Koken International FZ LLC'
  },
  description: 'Premium FIVE SENSES heat-not-burn sticks, herbal sticks, OEM private label, devices and distributor quote enquiries from Koken International FZ LLC in Ras Al Khaimah, UAE.',
  keywords: ['Koken International FZ LLC','FIVE SENSES','heat not burn sticks UAE','HNB sticks distributor','herbal sticks UAE','OEM private label HNB','Ras Al Khaimah supplier'],
  openGraph: {
    title: 'Koken International FZ LLC | FIVE SENSES HNB Products',
    description: 'Premium heat-not-burn and herbal stick product website with B2B lead channels.',
    type: 'website',
    locale: 'en_AE'
  }
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    brand: site.brand,
    email: site.email,
    telephone: site.whatsapp,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Al Hamra Industrial Zone-FZ RAK',
      addressLocality: 'Ras Al Khaimah',
      addressCountry: 'AE'
    },
    areaServed: ['UAE','Dubai','Abu Dhabi','Ras Al Khaimah','GCC','Middle East'],
    sameAs: [site.linkedIn]
  };
  return <html lang="en-AE"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} /><Navbar />{children}<StickyCTA /></body></html>;
}
