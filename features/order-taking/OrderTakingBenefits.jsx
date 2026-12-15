import Link from 'next/link'

const BENEFITS = [
  {
    icon: 'icon-chat',
    title: 'Give Phone Buyers a Helpful Experience',
    body: 'Some customers prefer speaking with someone before making a purchase. Our receptionists welcome their questions, explain approved product information and collect their order details, making it easier for customers to understand what they can request.',
  },
  {
    icon: 'icon-clock',
    title: 'Reduce Interruptions During Busy Hours',
    body: 'Your employees don\u2019t need to stop their work every time an order call comes in. Our receptionists handle incoming order enquiries, allowing your team to focus on customers, inventory, packing and other important business tasks.',
  },
  {
    icon: 'icon-list-check',
    title: 'Capture More Complete Order Details',
    body: 'Missing product codes, incorrect quantities and unclear delivery instructions can cause problems later. We follow your agreed questions and confirm key details with callers, giving your team more complete information to work with.',
  },
  {
    icon: 'icon-doc-arrow',
    title: 'Make Order Follow-Up Easier',
    body: 'Your employees can see what the customer requested and which steps have already been completed. Clear order records help your team identify pending approvals, payment requirements and other actions that still need attention.',
  },
]

export default function OrderTakingBenefits() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="order-benefits-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-smile [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Benefits of order taking service
          </p>
          <h2
            id="order-benefits-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Keep Customer Orders Moving{' '}
            <br />
            While Your Team Focuses on Business
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Our order taking answering service gives customers a helpful point of contact while your employees focus
            on serving customers, preparing orders and managing daily work.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-12">
          <figure>
            {/* Placeholder: swap for a photo of your own packing bench or
                counter when one is available. */}
            <img
              src="/images/higher-close-rates-live-phone-answering-service.webp"
              alt="A small business owner packing customer orders"
              width={1200}
              height={1200}
              loading="lazy"
              decoding="async"
              className="h-full min-h-[18rem] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-2.5 text-sm text-gray-600">More room to focus on your business.</figcaption>
          </figure>

          <ul className="list-none divide-y divide-gray-300/50 border-t border-gray-300/50">
            {BENEFITS.map((benefit) => (
              <li key={benefit.title} className="flex items-start gap-4 py-5">
                <span
                  className={`icon-mask ${benefit.icon} [--icon-size:1.5rem] flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                  aria-hidden="true"
                ></span>
                <span className="min-w-0">
                  <h3 className="text-[1.05rem] font-bold leading-snug text-[#1b4332]">{benefit.title}</h3>
                  <span className="mt-1 block text-base leading-relaxed text-gray-600">{benefit.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 rounded-xl bg-[#1d4b37] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.2rem] font-extrabold text-white">
              Spend Less Time on Calls. Focus More on Your Customers.
            </span>
            <span className="mt-1 block text-base text-white/70">
              Let our receptionists handle incoming order calls while your team keeps business moving.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Get Started With Order Taking
          </Link>
        </div>
      </div>
    </section>
  )
}
