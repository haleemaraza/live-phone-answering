import Link from 'next/link'

// Section 9. Twelve types, four-up on large screens so all three rows fill.
const TYPES = [
  {
    icon: 'icon-building',
    title: 'Retail and Ecommerce Businesses',
    body: 'Help customers place orders over the phone when they need product information or assistance. We capture product choices, sizes, colours and quantities using your approved catalogue and ordering instructions.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Catalogue and Mail-Order Businesses',
    body: 'Customers may call after browsing your printed or digital catalogue. We collect product numbers, campaign references, quantities and promotional details to help your team process their requests.',
  },
  {
    icon: 'icon-layers',
    title: 'Wholesalers and Distributors',
    body: 'Wholesale orders often involve larger quantities and account-specific requirements. We capture business details, customer references, product codes, pack sizes and purchase order information for your team to review.',
  },
  {
    icon: 'icon-gear',
    title: 'Industrial Parts and Tools Suppliers',
    body: 'Customers buying industrial parts need to make sure they request the correct products. We collect part numbers, specifications, quantities and other details your team needs to check before accepting an order.',
  },
  {
    icon: 'icon-refresh',
    title: 'Auto Parts and Accessories Stores',
    body: 'Customers may need help identifying the right replacement parts or accessories. We record part numbers, product details and relevant vehicle information so your team can review the request and confirm compatibility.',
  },
  {
    icon: 'icon-home',
    title: 'Homeware and Furniture Stores',
    body: 'Furniture and homeware orders often involve different colours, sizes, finishes and delivery requirements. We capture the customer\u2019s preferred products, dimensions, quantities and delivery choices according to your approved ordering process.',
  },
  {
    icon: 'icon-price-tag',
    title: 'Apparel and Footwear Brands',
    body: 'Customers may want to order different styles, colours and sizes in one call. Our receptionists record each item and its required details to help your team review the complete order.',
  },
  {
    icon: 'icon-heart',
    title: 'Beauty and Personal Care Businesses',
    body: 'From skincare products to personal care items, customers may have questions before placing an order. We capture product names, variants, pack sizes and quantities using your approved product information.',
  },
  {
    icon: 'icon-briefcase',
    title: 'Office and Business Supply Companies',
    body: 'Businesses often place regular orders for office supplies and equipment. We record product codes, pack quantities, account references and repeat-order details to make the ordering process easier to manage.',
  },
  {
    icon: 'icon-smile',
    title: 'Pet Supply Businesses',
    body: 'Pet owners may call to order food, accessories and other supplies. We capture product types, sizes, quantities and delivery preferences so your team receives the details needed to handle their requests.',
  },
  {
    icon: 'icon-sun',
    title: 'Garden and Outdoor Product Stores',
    body: 'Customers may need different gardening tools, outdoor equipment and supplies. We collect product names, quantities, item details and delivery or collection preferences based on your available options.',
  },
  {
    icon: 'icon-pencil-circle',
    title: 'Gift and Personalised Product Businesses',
    body: 'Custom gifts often require extra information before an order can be completed. We capture product choices, names, personalisation requests and other special instructions for your team to review and approve.',
  },
]

export default function OrderBusinessTypes() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="order-types-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-buildings-arrow [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Custom order taking support for multiple businesses
          </p>
          <h2
            id="order-types-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Order Taking Support for{' '}
            <br />
            Different Types of Businesses
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Our order taking service follows your instructions and captures the information your team needs.
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TYPES.map((type) => (
            <li
              key={type.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-white p-5 sm:p-6"
            >
              <span
                className={`icon-mask ${type.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>
              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{type.title}</h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{type.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col items-start gap-5 rounded-xl bg-[#1d4b37] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.2rem] font-extrabold text-white">
              Whatever You Sell, Make Ordering Easier for Your Customers.
            </span>
            <span className="mt-1 block text-base text-white/70">
              Set up a phone order taking process that fits your products, customers and business requirements.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Business Order Plan
          </Link>
        </div>
      </div>
    </section>
  )
}
