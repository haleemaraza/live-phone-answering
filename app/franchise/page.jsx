import FranchiseHero from '@/features/franchise/FranchiseHero'
import RatingsTrustBar from '@/components/RatingsTrustBar'
import FranchiseServices from '@/features/franchise/FranchiseServices'
import FranchiseRouting from '@/features/franchise/FranchiseRouting'
import FranchiseHowItWorks from '@/features/franchise/FranchiseHowItWorks'
import FranchiseRoles from '@/features/franchise/FranchiseRoles'
import FranchiseBrandStandards from '@/features/franchise/FranchiseBrandStandards'
import FranchiseIntegrations from '@/features/franchise/FranchiseIntegrations'
import FranchiseIndustries from '@/features/franchise/FranchiseIndustries'
import FranchiseWhyChooseUs from '@/features/franchise/FranchiseWhyChooseUs'
import FranchiseChallenges from '@/features/franchise/FranchiseChallenges'
import PlanPricing from '@/components/PlanPricing'
import Testimonials from '@/components/Testimonials'
import FaqSection from '@/components/FaqSection'
import ContactFormSection from '@/components/ContactFormSection'
import { franchiseFaq } from '@/components/faq-content'

const BASE_URL = 'https://livephoneanswering.com'

export const metadata = {
  // Used verbatim: the written title already carries its own qualifier and at
  // 55 characters fills the search result, so the brand suffix the other pages
  // append would push it past where Google truncates.
  title: 'Franchise Answering Service | Local Routing & Brand Care',
  description:
    'Route every franchise call to the right location using your approved brand greeting, local rules, and backup workflows. Plan your call setup today. Call now!',
  alternates: { canonical: '/franchise' },
  // Kept out of search for now: noindex tells Google not to list the page,
  // while follow still lets it reach the linked pages. Remove this line (and
  // restore the route in app/sitemap.js) when the page should go public.
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'LivePhoneAnswering',
    locale: 'en_US',
    url: '/franchise',
    title: 'Franchise Answering Service for Growing Multi-Location Brands',
    description:
      'One trusted voice for every franchise location — live receptionists follow your approved greeting, territory routing and local call instructions.',
    images: [
      {
        url: '/images/Phone Answering Services.webp',
        width: 1122,
        height: 1402,
        alt: 'Live Phone Answering Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Franchise Answering Service for Growing Multi-Location Brands',
    description:
      'One trusted voice for every franchise location — live receptionists follow your approved greeting, territory routing and local call instructions.',
    images: ['/images/Phone Answering Services.webp'],
  },
}

// Describes the offering itself, which is what makes the page eligible for a
// service result rather than a plain blue link. The FAQ block is generated
// from the same data the page renders, so the two cannot drift apart.
const pageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Franchise Answering Service',
    serviceType: 'Franchise call answering, territory routing and multi-location message handling',
    description:
      'Live receptionists answer calls for franchise networks using the brand-approved greeting, capture customer enquiries and appointment requests, then route each request to the responsible franchise location or capture a message using the instructions the brand has agreed.',
    url: `${BASE_URL}/franchise`,
    areaServed: { '@type': 'Country', name: 'United States' },
    provider: {
      '@type': 'Organization',
      name: 'LivePhoneAnswering',
      url: BASE_URL,
      telephone: '+1-857-453-1055',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: franchiseFaq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
]

export default function FranchiseAnsweringServicePage() {
  return (
    <main className="w-full">
      <FranchiseHero />
      <RatingsTrustBar label="Trusted by 5,000+ high-volume local businesses & multi-line front desks" />
      <FranchiseServices />
      <FranchiseRouting />
      <FranchiseHowItWorks />
      <FranchiseRoles />
      <FranchiseBrandStandards />
      <FranchiseIntegrations />
      <FranchiseWhyChooseUs />
      <FranchiseIndustries />
      <PlanPricing
        headingId="franchise-pricing-heading"
        heading="Franchise Answering Service Plans That Grow With Your Business"
        intro="Whether you manage one franchise location or oversee several, every customer call matters. Our franchise answering service helps you manage incoming enquiries, capture new leads and connect callers with the right location."
        descriptions={{
          'Starter Virtual Receptionist':
            'For individual franchise owners who need reliable phone support and professional customer service.',
          'Growth Virtual Receptionist':
            'For growing franchise locations that receive regular customer enquiries and need help managing daily calls.',
          'Business Virtual Receptionist':
            'For established franchise businesses and multi-location operators that need more organised call handling across their operations.',
        }}
        customTitle="Managing Multiple Franchise Locations?"
        customBody="If you oversee several franchise locations or manage a growing franchise network, you may need more than a standard answering plan. We'll review the support your franchise network needs and help you find a suitable arrangement."
        footnote="All plans are subject to agreed service scope, call volume, software compatibility and setup requirements."
      />
      <FranchiseChallenges />
      <Testimonials />
      <FaqSection {...franchiseFaq} />
      <ContactFormSection theme="dark" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
    </main>
  )
}
