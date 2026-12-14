import MedicalHero from '@/features/medical/MedicalHero'
import RatingsTrustBar from '@/components/RatingsTrustBar'
import MedicalServices from '@/features/medical/MedicalServices'
import MedicalHowItWorks from '@/features/medical/MedicalHowItWorks'
import MedicalPrivacy from '@/features/medical/MedicalPrivacy'
import MedicalIntegrations from '@/features/medical/MedicalIntegrations'
import MedicalBenefits from '@/features/medical/MedicalBenefits'
import MedicalDepartments from '@/features/medical/MedicalDepartments'
import MedicalReceptionist from '@/features/medical/MedicalReceptionist'
import MedicalWhyChooseUs from '@/features/medical/MedicalWhyChooseUs'
import MedicalGrowth from '@/features/medical/MedicalGrowth'
import PlanPricing from '@/components/PlanPricing'
import Testimonials from '@/components/Testimonials'
import FaqSection from '@/components/FaqSection'
import ContactFormSection from '@/components/ContactFormSection'
import { medicalFaq } from '@/components/faq-content'

const BASE_URL = 'https://livephoneanswering.com'

export const metadata = {
  // Used verbatim: the written title already carries its own qualifier and at
  // 59 characters fills the search result, so the brand suffix the other pages
  // append would push it past where Google truncates.
  title: 'Medical Answering Service | Reliable Healthcare Call Support',
  description:
    'Get reliable medical answering support for patient enquiries, appointment requests, messages, and after-hours calls. Keep your practice connected. Call now!',
  alternates: { canonical: '/medical' },
  openGraph: {
    type: 'website',
    siteName: 'LivePhoneAnswering',
    locale: 'en_US',
    images: [
      { url: '/images/Phone Answering Services.webp', width: 1122, height: 1402, alt: 'Live Phone Answering Service' },
    ],
    title: 'Medical Answering Service | Reliable Healthcare Call Support',
    description:
      'Get reliable medical answering support for patient enquiries, appointment requests, messages, and after-hours calls. Keep your practice connected. Call now!',
    url: '/medical',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/Phone Answering Services.webp'],
    title: 'Medical Answering Service | Reliable Healthcare Call Support',
    description:
      'Get reliable medical answering support for patient enquiries, appointment requests, messages, and after-hours calls. Keep your practice connected. Call now!',
  },
}

// Describes the offering itself, which is what makes the page eligible for a
// service result rather than a plain blue link. The FAQ block mirrors the
// questions actually rendered further down the page.
const pageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Medical Answering Service',
    serviceType: 'Medical call answering, appointment request handling and on-call routing',
    description:
      'Live receptionists answer calls for healthcare practices, capturing patient enquiries, appointment requests and practice messages, then routing calls or delivering summaries using the instructions the practice has approved.',
    url: `${BASE_URL}/medical`,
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
    mainEntity: medicalFaq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
]

export default function MedicalAnsweringServicePage() {
  return (
    <main className="w-full">
      <MedicalHero />
      <RatingsTrustBar label="Trusted by 5,000+ high-volume local businesses & multi-line front desks" />
      <MedicalServices />
      <MedicalHowItWorks />
      <MedicalPrivacy />
      <MedicalIntegrations />
      <MedicalBenefits />
      <MedicalDepartments />
      <MedicalWhyChooseUs />
      <MedicalReceptionist />
      <PlanPricing
        headingId="medical-pricing-heading"
        heading="Medical Virtual Receptionist Plans to Fit Your Practice"
        intro="Whether you run a small clinic or manage a busy practice with several clinicians, our plans provide live call answering, message taking and additional call-handling features."
        descriptions={{
          'Starter Virtual Receptionist':
            'For smaller practices that need reliable live call answering and basic patient message support.',
          'Growth Virtual Receptionist':
            'For growing practices that need more support with patient intake, appointment requests and daily call management.',
          'Business Virtual Receptionist':
            'For busy practices with higher call volumes, multiple clinicians and more detailed call routing requirements.',
        }}
        customTitle="Need 1,000+ Minutes or Multi-Location Coverage?"
        customBody="If your practice receives a high number of calls or operates across several locations, a standard plan may not cover all your needs."
        footnote="Our appointment request handling service collects booking requests and shares them with your team. Direct bookings and software integrations are handled separately."
      />
      <MedicalGrowth />
      <Testimonials />
      <FaqSection {...medicalFaq} />
      <ContactFormSection theme="dark" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
    </main>
  )
}
