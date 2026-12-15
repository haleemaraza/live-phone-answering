import OrderTakingHero from '@/features/order-taking/OrderTakingHero'
import RatingsTrustBar from '@/components/RatingsTrustBar'
import OrderTakingServices from '@/features/order-taking/OrderTakingServices'
import OrderTakingHowItWorks from '@/features/order-taking/OrderTakingHowItWorks'
import OrderRecord from '@/features/order-taking/OrderRecord'
import OrderCatalogueRules from '@/features/order-taking/OrderCatalogueRules'
import OrderTakingIntegrations from '@/features/order-taking/OrderTakingIntegrations'
import OrderTakingBenefits from '@/features/order-taking/OrderTakingBenefits'
import OrderBusinessTypes from '@/features/order-taking/OrderBusinessTypes'
import OrderTakingReceptionist from '@/features/order-taking/OrderTakingReceptionist'
import OrderTakingWhyChooseUs from '@/features/order-taking/OrderTakingWhyChooseUs'
import OrderInformationNeeded from '@/features/order-taking/OrderInformationNeeded'
import PlanPricing from '@/components/PlanPricing'
import Testimonials from '@/components/Testimonials'
import FaqSection from '@/components/FaqSection'
import ContactFormSection from '@/components/ContactFormSection'
import { orderTakingFaq } from '@/components/faq-content'

const BASE_URL = 'https://livephoneanswering.com'

export const metadata = {
  title: 'Order Taking Answering Service - Custom, 24/7, & 365 Days',
  description:
    'Make ordering easy with our professional order taking service. We capture customer details, product choices and orders while your team focuses on business.',
  alternates: { canonical: '/order-taking' },
  // Kept out of search for now: noindex tells Google not to list the page,
  // while follow still lets it reach the linked pages. Remove this line (and
  // restore the route in app/sitemap.js) when the page should go public.
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'LivePhoneAnswering',
    locale: 'en_US',
    url: '/order-taking',
    title: 'Order Taking Answering Service for Phone Orders',
    description:
      'A helpful answer, clear order details and an agreed next step — phone orders captured against your catalogue and handling rules.',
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
    title: 'Order Taking Answering Service for Phone Orders',
    description:
      'A helpful answer, clear order details and an agreed next step — phone orders captured against your catalogue and handling rules.',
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
    name: 'Order Taking Answering Service',
    serviceType: 'Phone order taking and order enquiry handling',
    description:
      'Live receptionists answer order calls in a business’s name, capture product choices, variants, quantities and delivery preferences against the approved catalogue, record the order status and follow the agreed route for acceptance, payment and exceptions.',
    url: `${BASE_URL}/order-taking`,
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
    mainEntity: orderTakingFaq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
]

export default function OrderTakingPage() {
  return (
    <main className="w-full">
      <OrderTakingHero />
      <RatingsTrustBar label="Trusted by 5,000+ high-volume local businesses & multi-line front desks" />
      <OrderTakingServices />
      <OrderTakingHowItWorks />
      <OrderCatalogueRules />
      <OrderTakingBenefits />
      <OrderBusinessTypes />
      <OrderTakingReceptionist />
      <OrderTakingIntegrations />
      <OrderTakingWhyChooseUs />
      <OrderRecord />
      <PlanPricing
        headingId="order-taking-pricing-heading"
        heading="Choose an Order Taking Plan That Fits Your Business"
        intro="Whether you receive a few phone orders each day or handle regular customer enquiries, we have plans to suit different business needs. Choose a monthly minute allowance based on your expected call volume and the level of receptionist support you need."
        descriptions={{
          'Starter Virtual Receptionist':
            'A practical choice for small businesses that need help answering calls, recording order requests and handling basic product questions. Get professional phone support without hiring an additional receptionist.',
          'Growth Virtual Receptionist':
            'Ideal for growing businesses that receive more customer calls and need additional support. This plan offers custom call instructions, lead qualification, appointment scheduling and better coordination of customer enquiries.',
          'Business Virtual Receptionist':
            'Designed for businesses with higher call volumes, wholesale enquiries and more detailed order handling needs. Get additional support for managing customer calls, capturing order information and coordinating requests across your team.',
        }}
        customTitle="Need More Than 1,000 Minutes or a Custom Order Setup?"
        customBody="Talk to our team about your requirements and we'll help you explore a suitable arrangement."
        footnote="Order entry, payment handling, order acceptance and fulfilment are subject to the agreed plan, supported systems and setup requirements."
      />
      <OrderInformationNeeded />
      <Testimonials />
      <FaqSection {...orderTakingFaq} />
      <ContactFormSection theme="dark" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
    </main>
  )
}
