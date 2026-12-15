import Link from 'next/link'

const REASONS = [
  {
    icon: 'icon-sliders',
    title: 'Order Handling Built Around Your Products',
    body: 'Every business has different products and ordering requirements. We review your catalogue, product details, prices and common customer questions to help receptionists follow the same process your team uses.',
  },
  {
    icon: 'icon-list-check',
    title: 'Important Order Details Checked With Customers',
    body: 'Small mistakes can lead to incorrect orders and unnecessary follow-up. Our receptionists can read back product choices, sizes, variants and quantities so customers have an opportunity to confirm the details before the call ends.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Clear Information About Order Status',
    body: 'Your team should know whether an order has been recorded, submitted or is still waiting for approval. We follow your agreed status process so everyone understands what has happened and what needs attention.',
  },
  {
    icon: 'icon-phone-forward',
    title: 'Clear Steps for Special Requests',
    body: 'Unavailable products, unclear prices and unusual customer requests need the right attention. We follow your instructions for passing these situations to the appropriate person instead of making decisions without approval.',
  },
  {
    icon: 'icon-layers',
    title: 'Setup That Fits Your Daily Workflow',
    body: 'We review your phone forwarding, order records, system access and message delivery requirements before launch. This helps create a practical order taking process that fits your existing tools and responsibilities.',
  },
  {
    icon: 'icon-pencil-circle',
    title: 'Instructions That Can Change With Your Business',
    body: 'Products, prices and promotions may change over time. You can provide updated information and instructions so our receptionists have the correct details when handling future customer orders.',
  },
]

export default function OrderTakingWhyChooseUs() {
  return (
    <section className="w-full bg-[#1b4332] py-14 md:py-16" aria-labelledby="order-why-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="icon-mask icon-shield-check [--icon-size:1rem] inline-flex items-center gap-2 bg-white/10 text-[#a8c47d] rounded-full text-sm font-semibold px-4 py-1.5">
              Why choose Live Phone Answering
            </p>
            <h2
              id="order-why-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-white"
            >
              Why Choose Live Phone Answering{' '}
              <br />
              for Your Order Taking Needs?
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/70 lg:pt-14">
            Your receptionists need to understand your products, follow your instructions and collect accurate
            information.
          </p>
        </div>

        <ul className="mt-9 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title} className="h-full rounded-xl bg-[#f7f7f0] p-6">
              <span
                className={`icon-mask ${reason.icon} [--icon-size:1.9rem] block text-[#4f6630]`}
                aria-hidden="true"
              ></span>
              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{reason.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-gray-600">{reason.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-col items-start gap-5 border-t border-[#8CA365]/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.4rem] font-extrabold text-white">
              Let Us Handle the Calls While You Handle the Business.
            </span>
            <span className="mt-1 block text-lg text-[#a8c47d]">
              Get a reliable order taking service built around your products, customer needs and team workflows.
            </span>
          </p>

          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Order Taking Plan
          </Link>
        </div>
      </div>
    </section>
  )
}
