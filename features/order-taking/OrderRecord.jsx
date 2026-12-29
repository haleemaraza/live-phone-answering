import Link from 'next/link'

// Section 5. The hero's "See a Sample Order" link targets this section.
const SCOPE = [
  {
    number: '01',
    icon: 'icon-doc-check',
    title: "Capture the Customer's Order",
    body: 'We collect the product name, variant, item code, quantity and relevant customer information. Our receptionists follow your approved questions and check important details with the caller before completing the call.',
  },
  {
    number: '02',
    icon: 'icon-desktop',
    title: 'Record the Details Through Your Agreed Process',
    body: 'Depending on your setup, order details may be entered into an approved platform or sent to your team for processing. We make sure the actual submission status is clear.',
  },
  {
    number: '03',
    icon: 'icon-arrow-right',
    title: 'Identify What Happens Next',
    body: 'Your team can see whether an order needs stock confirmation, payment, approval or another action. This makes it easier to assign responsibility and keep customers informed about their requests.',
  },
]

export default function OrderRecord() {
  return (
    <section
      id="sample-order"
      className="w-full scroll-mt-28 bg-[#f8f7f2] py-14 md:py-16"
      aria-labelledby="order-record-heading"
    >
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-doc-arrow [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Order process and next steps
          </p>
          <h2
            id="order-record-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            See How We Capture and{' '}
            <br />
            Organize Customer Orders
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            We capture the agreed product and customer details, then follow your process for recording and sharing
            the request.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#5f7a3a]">
              Agree on your handling scope
            </p>

            <ol className="mt-5 list-none divide-y divide-gray-300/50 border-t border-gray-300/50">
              {SCOPE.map((item) => (
                <li key={item.number} className="flex items-start gap-4 py-5">
                  <span
                    className={`icon-mask ${item.icon} [--icon-size:1.4rem] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[#eef2e6] text-[#4f6630]`}
                    aria-hidden="true"
                  ></span>
                  <span className="min-w-0">
                    <h3 className="flex items-baseline gap-3 text-[1.05rem] font-bold leading-snug text-[#1b4332]">
                     
                      {item.title}
                    </h3>
                    <span className="mt-1 block text-base leading-relaxed text-gray-600">{item.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="icon-mask icon-question [--icon-size:1.1rem] mt-5 flex items-start gap-3 text-sm text-gray-600 before:mt-0.5 before:flex-shrink-0 before:text-[#5f7a3a]">
              System entry and payment support are agreed during setup.
            </p>
          </div>

          {/* The diagram is tall, so it is contained to the height of the
              steps beside it rather than setting the row's height itself. */}
          <figure className="relative h-[26rem] overflow-hidden rounded-xl sm:h-[34rem] lg:h-full">
            <img
              src="/images/jh.jpeg"
              alt="Flowchart of an order from capture through merchant acceptance, stock check, payment and dispatch"
              width={864}
              height={1152}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain object-center"
            />
          </figure>
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 rounded-xl bg-[#eef0e6] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.15rem] font-extrabold text-[#1b4332]">
              Every Order Should Have a Clear Next Step.
            </span>
            <span className="mt-1 block text-base text-gray-600">
              Define the details, status and handoff your team needs.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#1d4b37] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#164032]"
          >
            Set Up My Order Taking Process
          </Link>
        </div>
      </div>
    </section>
  )
}
