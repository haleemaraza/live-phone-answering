import Link from 'next/link'

// Section 4: the routing steps on the left, a worked call example on the
// right, then the exception handling underneath.
const STEPS = [
  {
    number: '01',
    icon: 'icon-home',
    title: '1. Verify the Service Address',
    body: 'Find out where the work is needed and what the caller is asking for.',
  },
  {
    number: '02',
    icon: 'icon-check-search',
    title: '2. Match Against Approved Territories',
    body: 'Compare the location and service requested with your franchise directory.',
  },
  {
    number: '03',
    icon: 'icon-phone-forward',
    title: '3. Execute the Local Call Plan',
    body: 'Try the approved live transfer or log a callback request, making sure the caller gets a timely response.',
  },
  {
    number: '04',
    icon: 'icon-clipboard-check',
    title: '4. Document the Next Action',
    body: 'Note the receiving team and clearly explain the outcome to the caller and your team.',
  },
]

const EXAMPLE_ROWS = [
  { label: 'Enquiry type', value: 'New customer request' },
  { label: 'Service zone', value: 'North region' },
  { label: 'Routed to', value: 'Local franchise team' },
  { label: 'Next step', value: 'Callback request logged' },
]

const EXCEPTIONS = [
  {
    icon: 'icon-overlap',
    title: 'Conflicting Boundaries',
    body: 'When an address sits on overlapping borders or triggers conflicting rules, send the unclear match to your designated reviewer before assigning the lead. This prevents duplicate outreach and ensures the right franchise responds.',
  },
  {
    icon: 'icon-split-arrows',
    title: 'Out-of-Area Requests',
    body: 'If a caller requests service outside approved zones, share your standard response explaining coverage limits. Log their contact details, location and service needs so your review team can assess future expansion or referrals.',
  },
  {
    icon: 'icon-phone-forward',
    title: 'Branch Unavailable',
    body: 'When the assigned franchise cannot take live calls, use the agreed fallback or callback workflow immediately. Capture complete enquiry details and keep the lead tied to its home territory for prompt follow-up.',
  },
]

export default function FranchiseRouting() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="franchise-routing-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-buildings-arrow [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Location &amp; territory routing
          </p>
          <h2
            id="franchise-routing-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Route Every Enquiry to{' '}
            <br />
            the Right Franchise Location
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Rely on your approved service areas and local playbooks so every customer request lands where it belongs.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-7">
          <ol className="list-none rounded-xl border border-gray-300/50 bg-white p-6 sm:p-7">
            {STEPS.map((step, index) => (
              <li key={step.number} className={`flex items-start gap-4 ${index > 0 ? 'mt-6' : ''}`}>
                <span
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#8CA365] text-sm font-bold text-[#4f6630]"
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <span
                  className={`icon-mask ${step.icon} [--icon-size:1.4rem] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[#eef2e6] text-[#4f6630]`}
                  aria-hidden="true"
                ></span>
                <span className="min-w-0">
                  <h3 className="text-[1.02rem] font-bold leading-snug text-[#1b4332]">{step.title}</h3>
                  <span className="mt-1 block text-base leading-relaxed text-gray-600">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="rounded-xl bg-[#1d4b37] p-6 sm:p-7">
            <p className="flex items-start gap-4">
              <span
                className="icon-mask icon-phone-chat [--icon-size:1.6rem] flex-shrink-0 border-r border-white/20 pr-4 text-[#a8c47d]"
                aria-hidden="true"
              ></span>
              <span className="min-w-0">
                <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#a8c47d]">
                  Sample call walkthrough
                </span>
                <span className="mt-1 block text-[1.2rem] font-extrabold leading-snug text-white">
                  A request with a clear path forward.
                </span>
              </span>
            </p>

            <dl className="mt-5 grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] border-t border-white/15">
              {EXAMPLE_ROWS.map((row) => (
                <div key={row.label} className="contents">
                  <dt className="border-b border-white/10 py-3 text-base font-bold text-white">{row.label}</dt>
                  <dd className="border-b border-white/10 py-3 text-base text-white/75">{row.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 rounded-lg bg-[#c9dfb0] px-5 py-3.5 text-center text-[1.05rem] font-bold text-[#1a2e35]">
              Pending local follow-up
            </p>
          </div>
        </div>

        <h3 className="mt-9 text-[1.3rem] font-extrabold text-[#1b4332]">How to handle edge cases.</h3>

        <ul className="mt-4 grid list-none grid-cols-1 gap-6 border-t border-gray-300/50 pt-6 sm:grid-cols-3 sm:divide-x sm:divide-gray-300/50">
          {EXCEPTIONS.map((exception, index) => (
            <li key={exception.title} className={index > 0 ? 'sm:pl-6' : ''}>
              <span
                className={`icon-mask ${exception.icon} [--icon-size:1.6rem] block text-[#4f6630]`}
                aria-hidden="true"
              ></span>
              <h4 className="mt-3 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{exception.title}</h4>
              <p className="mt-1.5 text-base leading-relaxed text-gray-600">{exception.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-start gap-5 border-t border-gray-300/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[1.15rem] font-extrabold text-[#1b4332]">
            Your territories. Your rules. Seamless handoffs.
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#1d4b37] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#164032]"
          >
            Set Up Franchise Call Routing
          </Link>
        </div>
      </div>
    </section>
  )
}
