import Link from 'next/link'

// Section 6: what callers can be told, drawn from the sources the business
// approves, and where a question has to go back to the team.
const RULES = [
  {
    icon: 'icon-layers',
    title: 'Products and Quantities',
    body: 'We capture product names, codes, sizes, variants, units and pack quantities according to your catalogue and ordering requirements.',
    checks: ['Product names and codes', 'Sizes, colours and variants', 'Pack sizes and minimum quantities'],
  },
  {
    icon: 'icon-price-tag',
    title: 'Prices and Special Offers',
    body: 'We use the price information and promotional details you approve, while sending special quotes, unclear prices and exceptions to your team for review.',
    checks: ['Approved product prices', 'Promotional offers and discounts', 'Special pricing and quotes requiring approval'],
  },
  {
    icon: 'icon-calendar-clock',
    title: 'Product Availability and Delivery',
    body: 'Our receptionists follow your approved stock information and delivery rules, recording preferences and directing questions that need an updated check to your team.',
    checks: ['Approved stock information', 'Delivery and collection choices', 'Order cutoffs and delivery time zones'],
  },
  {
    icon: 'icon-split-arrows',
    title: 'Special Requests and Order Approvals',
    body: 'We agree on how to handle unavailable items, product substitutions, unusual quantities and requests that need special approval, so customers receive a clear next step.',
    checks: ['Missing or unclear order details', 'Unavailable products and substitutions', 'Changes requiring approval'],
  },
]

export default function OrderCatalogueRules() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="order-rules-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-10">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#5f7a3a]">
              Your business. Your custom call plan.
            </p>
            <h2
              id="order-rules-heading"
              className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
            >
              Give Our Receptionists{' '}
              <br />
              the Information They Need{' '}
              <br />
              to Take Orders Correctly
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              We work with the product information, prices and instructions you approve so our receptionists can
              handle customer enquiries consistently and collect the correct order details.
            </p>

            <div className="mt-6 rounded-xl bg-[#1d4b37] px-6 py-5">
              <p className="icon-mask icon-clipboard-check [--icon-size:1.4rem] flex items-center gap-3 text-[1.1rem] font-extrabold text-white before:flex-shrink-0 before:text-[#a8c47d]">
                Start With Your Product Information
              </p>
              <p className="mt-2 text-base leading-relaxed text-white/70">
                Share the product catalogue, ordering instructions and approved information your receptionists need.
                We&rsquo;ll review the required details, identify questions that may come up and agree on how requests
                should be handled.
              </p>
            </div>

            <Link
              prefetch={false}
              href="/contact-us"
              className="icon-mask icon-arrow-right [--icon-size:0.9rem] mt-5 inline-flex flex-row-reverse items-center gap-3 rounded-lg bg-[#1d4b37] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#164032]"
            >
              Review My Order Taking Setup
            </Link>
          </div>

          <ul className="grid list-none grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {RULES.map((rule) => (
              <li key={rule.title}>
                <span
                  className={`icon-mask ${rule.icon} [--icon-size:1.5rem] flex h-11 w-11 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                  aria-hidden="true"
                ></span>
                <h3 className="mt-3 text-[1.05rem] font-bold leading-snug text-[#1b4332]">{rule.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">{rule.body}</p>

                <ul className="mt-3 list-none space-y-2 border-t border-gray-300/50 pt-3">
                  {rule.checks.map((check) => (
                    <li key={check} className="flex items-start gap-2.5">
                      <span
                        className="icon-mask icon-check [--icon-size:0.7rem] mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#eef2e6] text-[#4f6630]"
                        aria-hidden="true"
                      ></span>
                      <span className="text-base text-gray-700">{check}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-start gap-5 rounded-xl bg-[#eef0e6] px-6 py-5">
          <span
            className="icon-mask icon-split-arrows [--icon-size:1.8rem] mt-0.5 flex-shrink-0 text-[#4f6630]"
            aria-hidden="true"
          ></span>
          <div className="min-w-0">
            <h3 className="text-[1.15rem] font-extrabold text-[#1b4332]">When a Customer Needs More Information</h3>
            <p className="mt-1 text-base leading-relaxed text-gray-600">
              Our receptionists record the question and follow your agreed handoff process rather than guessing or
              giving an unapproved answer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
