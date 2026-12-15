// Section 12. Same card shell as the business-type grid, on the light
// background. The numbers live in the title strings rather than as their own
// expression: React puts a comment marker between two adjacent expressions,
// which would split the heading text for screen readers and for anything
// parsing the exported HTML.
const DETAILS = [
  {
    icon: 'icon-id-card',
    title: '1. Customer Contact Information',
    body: 'We collect the customer’s name, phone number, email address and any required account details. This gives your team a way to contact the customer if something needs clarification or further confirmation.',
  },
  {
    icon: 'icon-doc-check',
    title: '2. Product Names and Item Numbers',
    body: 'We record the exact product name, SKU or item number wherever available. This helps your team identify the correct product and reduces confusion when your catalogue includes similar items or different versions.',
  },
  {
    icon: 'icon-layers',
    title: '3. Product Options and Quantities',
    body: 'Customers may want specific sizes, colours, styles or pack quantities. We capture each selection carefully and repeat important details when needed so your team receives a clearer picture of the requested order.',
  },
  {
    icon: 'icon-home',
    title: '4. Delivery or Collection Details',
    body: 'We record the customer’s preferred delivery or collection option, along with the relevant address and special instructions. Your team can review these details before confirming availability, delivery costs and fulfilment arrangements.',
  },
  {
    icon: 'icon-dollar',
    title: '5. Payment Preferences',
    body: 'If your business offers different payment methods, we can record the customer’s preferred option. Any payment collection or processing must follow your approved payment procedure and supported system setup.',
  },
  {
    icon: 'icon-pencil-circle',
    title: '6. Special Instructions and Requests',
    body: 'Some customers have additional requirements, such as delivery notes, gift messages or product substitutions. We record these requests and pass anything requiring approval to the appropriate person.',
  },
]

export default function OrderInformationNeeded() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="order-information-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-intake-list [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            What we capture for each order
          </p>
          <h2
            id="order-information-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            What Information Do We Need{' '}
            <br />
            to Process a Customer Order?
          </h2>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DETAILS.map((detail) => (
            <li
              key={detail.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-white p-5 sm:p-6"
            >
              <span
                className={`icon-mask ${detail.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>

              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{detail.title}</h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{detail.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
