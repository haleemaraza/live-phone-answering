import PropertyHero from '@/features/property-management/PropertyHero'
import RatingsTrustBar from '@/components/RatingsTrustBar'
import PropertyBenefits from '@/features/property-management/PropertyBenefits'
import PropertyServices from '@/features/property-management/PropertyServices'
import PropertyIntegrations from '@/features/property-management/PropertyIntegrations'
import PropertyHowItWorks from '@/features/property-management/PropertyHowItWorks'
import PropertyWhyChooseUs from '@/features/property-management/PropertyWhyChooseUs'
import PropertyReceptionist from '@/features/property-management/PropertyReceptionist'
import PropertyGrowth from '@/features/property-management/PropertyGrowth'
import PlanPricing from '@/components/PlanPricing'
import Testimonials from '@/components/Testimonials'
import FaqSection from '@/components/FaqSection'
import ContactFormSection from '@/components/ContactFormSection'
import { propertyFaq } from '@/components/faq-content'

const BASE_URL = 'https://livephoneanswering.com'

export const metadata = {
  // Used verbatim: at 49 characters the written title already fills the search
  // result, so appending the brand would push it past where Google truncates.
  title: 'Real Estate Property Management Answering Service',
  description:
    'A real estate property management answering virtual receptionist helps you stay available even when your office is closed. 24/7 support for your back office.',
  alternates: { canonical: '/real-estate' },
  // Kept out of search for now: noindex tells Google not to list the page,
  // while follow still lets it reach the linked pages. Remove this line (and
  // restore the route in app/sitemap.js) when the page should go public.
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'LivePhoneAnswering',
    locale: 'en_US',
    url: '/real-estate',
    title: 'Real Estate Property Management Answering Service',
    description:
      'Your tenants call. We make sure someone answers. Live receptionists handle tenant, owner and rental calls using your property call plan.',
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
    title: 'Real Estate Property Management Answering Service',
    description:
      'Your tenants call. We make sure someone answers. Live receptionists handle tenant, owner and rental calls using your property call plan.',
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
    name: 'Real Estate Property Management Answering Service',
    serviceType: 'Property management call answering and message handling',
    description:
      'Live receptionists answer calls for property managers and letting teams, capturing rental enquiries, tenant maintenance details and owner messages, then routing calls or delivering summaries using the instructions the business has agreed.',
    url: `${BASE_URL}/real-estate`,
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
    mainEntity: propertyFaq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
]

export default function PropertyManagementPage() {
  return (
    <main className="w-full">
      <PropertyHero />
      <RatingsTrustBar label="Trusted by 5,000+ high-volume local businesses & multi-line front desks" />
      <PropertyBenefits />
      <PropertyServices />
      <PropertyHowItWorks />
      <PropertyIntegrations />
      <PropertyWhyChooseUs />
      <PropertyReceptionist />
      <PlanPricing
        headingId="property-pricing-heading"
        heading="Virtual Receptionist Plans for Property Management Businesses"
        intro="Our virtual receptionists help manage incoming calls, collect rental leads, schedule appointments and keep important messages organized."
        descriptions={{
          'Starter Virtual Receptionist':
            'For smaller property portfolios that need someone to answer calls, take tenant messages and handle basic enquiries.',
          'Growth Virtual Receptionist':
            'For growing property management teams that need help with incoming calls, rental enquiries and property viewing requests.',
          'Business Virtual Receptionist':
            'For larger property portfolios and businesses handling calls across multiple buildings, with more detailed routing and escalation needs.',
        }}
        customTitle="Need 1,000+ Minutes or Support Across Multiple Properties?"
        customBody="Let's discuss your portfolio, call volume, emergency contact arrangements and property management software requirements."
        footnote="Property details, approved responses and escalation procedures are agreed during setup."
      />
      <PropertyGrowth />
      <Testimonials />
      <FaqSection {...propertyFaq} />
      <ContactFormSection theme="dark" />

      {pageSchema.map((schema) => (
        <script
          key={schema['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </main>
  )
}
