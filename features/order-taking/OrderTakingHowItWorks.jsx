import Link from 'next/link'
import ProcessBand from '@/components/ProcessBand'

const STEPS = [
  {
    number: '01',
    icon: 'icon-sliders',
    title: 'Set Up Your Order Taking Process',
    body: 'We learn about your products, catalogue, prices, delivery options and the information you need from customers. Together, we agree on the questions receptionists should ask and how different order requests should be handled.',
  },
  {
    number: '02',
    icon: 'icon-phone-ring',
    title: 'Answer Calls in Your Business Name',
    body: 'When a customer calls, our receptionists greet them using your approved business name. They listen to what the customer needs, answer permitted questions and guide them through the information required to place an order.',
  },
  {
    number: '03',
    icon: 'icon-list-check',
    title: 'Collect and Confirm Order Details',
    body: 'We record the product name, item code, size, colour, quantity and other required information. Before ending the call, our receptionists can read back the important details to help catch mistakes or missing information.',
  },
  {
    number: '04',
    icon: 'icon-doc-arrow',
    title: 'Send the Order Through the Agreed Process',
    body: 'Once the information is collected, we follow your approved process for sending or entering the order. Your team can see what was requested, what has been submitted and what still needs approval.',
  },
]

export default function OrderTakingHowItWorks() {
  return (
    <ProcessBand
      headingId="order-taking-how-heading"
      badge="How the order taking process works"
      heading={
        <>
          From the First Call to a{' '}
          <br />
          Clearly Recorded Order
        </>
      }
      intro="A good order taking process starts with clear instructions. Our receptionists then follow your approved process and make sure your team knows what happens next."
      steps={STEPS}
    >
      {/* The status note, then the closing bar with its own CTA. */}
      <div className="mt-9 flex items-start gap-5 rounded-xl bg-[#f7f7f0] px-6 py-5">
        <span
          className="icon-mask icon-doc-check [--icon-size:2rem] mt-0.5 flex-shrink-0 text-[#4f6630]"
          aria-hidden="true"
        ></span>
        <div className="min-w-0">
          <p className="text-[1.2rem] font-extrabold text-[#1b4332]">Keep Every Order Status Clear</p>
          <p className="mt-1 text-base leading-relaxed text-gray-600">
            Your team should know whether an order is simply recorded, entered into your system or waiting for
            approval. We follow agreed status labels so customers and employees are not given incorrect information
            about an order.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[1.15rem] font-extrabold text-white">Your catalogue. Your call plan. A clearer next step.</p>
        <Link
          prefetch={false}
          href="/contact-us"
          className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
        >
          Set Up My Order Taking Service
        </Link>
      </div>
    </ProcessBand>
  )
}
