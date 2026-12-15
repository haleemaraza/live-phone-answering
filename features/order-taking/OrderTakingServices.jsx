import Link from 'next/link'

// Section 3. Eight cards, four-up on large screens so both rows fill exactly.
const SERVICES = [
  {
    icon: 'icon-price-tag',
    title: 'New Product Orders',
    body: 'Make it easier for customers to order the products they want. Our receptionists collect product names, codes, sizes, colours and quantities, along with the customer\u2019s contact details, so your team has the information needed to review the request.',
  },
  {
    icon: 'icon-refresh',
    title: 'Repeat Customer Orders',
    body: 'Returning customers shouldn\u2019t have to explain everything again. We collect their previous order or account reference, confirm the products and quantities they want to order again, and pass the details through your preferred order process.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Catalogue and Promotional Orders',
    body: 'Customers may call after seeing a product in your catalogue, advertisement or special offer. We capture product codes, campaign references and requested quantities while following the promotional information and terms your business has approved.',
  },
  {
    icon: 'icon-question',
    title: 'Product Information and Questions',
    body: 'Help callers understand their options before placing an order. Our receptionists can use your approved product information to answer basic questions about sizes, colours, features, pack sizes and available options.',
  },
  {
    icon: 'icon-briefcase',
    title: 'Wholesale and Bulk Orders',
    body: 'Wholesale customers often have different ordering requirements from individual buyers. We collect business names, account references, product quantities, pack sizes and purchase order details so your sales team can review larger requests.',
  },
  {
    icon: 'icon-home',
    title: 'Delivery and Collection Requests',
    body: 'Customers may have specific delivery or collection preferences when placing an order. We record their preferred option, relevant delivery details and any special instructions within the choices your business has made available.',
  },
  {
    icon: 'icon-check-search',
    title: 'Existing Order Enquiries',
    body: 'Customers sometimes call to check on an order they have already placed. We collect their order reference, understand what information they need and share approved updates where access to the relevant information is available.',
  },
  {
    icon: 'icon-doc-reply',
    title: 'Order Changes, Cancellations and Returns',
    body: 'Customers may need to change an item, cancel an order or ask about a return. We capture the request and follow your instructions for sending it to the right person for review or approval.',
  },
]

const AUDIENCES = ['Retail & ecommerce', 'Catalogue sales', 'Wholesale', 'Repeat orders']

export default function OrderTakingServices() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="order-taking-services-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-clipboard-check [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Professional order taking answering service
          </p>
          <h2
            id="order-taking-services-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Take More Customer Orders{' '}
            <br />
            Without Keeping Your Team on the Phone
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Our telephone order taking service helps manage these calls, collect the right information and direct each
            request through your approved process.
          </p>

          <ul className="mt-5 flex list-none flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {AUDIENCES.map((audience, index) => (
              <li
                key={audience}
                className="flex items-center gap-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gray-600"
              >
                {audience}
                {index < AUDIENCES.length - 1 && (
                  <span aria-hidden="true" className="text-gray-400">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <li
              key={service.title}
              className="relative flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6"
            >
            

              <span
                className={`icon-mask ${service.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>

              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{service.title}</h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{service.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col items-start gap-5 rounded-xl bg-[#1d4b37] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.15rem] font-extrabold text-white">
              Every Order Deserves the Right Attention.
            </span>
            <span className="mt-1 block text-base text-white/70">
              Tell us how your business handles orders. We&rsquo;ll help create a call process that captures the
              details your team needs.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Order Taking Plan
          </Link>
        </div>

        {/* Keeps the scope honest: a captured request is not an accepted or
            paid order. */}
        <p className="mt-5 text-center text-sm text-gray-600">
          Order acceptance, payment, cancellations, returns and fulfilment follow your approved business process.
        </p>
      </div>
    </section>
  )
}
