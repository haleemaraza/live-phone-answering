import Link from 'next/link'

// Section 7: what stays the same brand-wide beside what varies per location,
// then the approval path for changing either.
const SHARED = [
  {
    icon: 'icon-chat',
    title: 'Greeting & Tone',
    body: 'Answer using your approved brand name, welcome script and conversational style.',
  },
  {
    icon: 'icon-layers',
    title: 'Service Descriptions',
    body: 'Provide clear, uniform explanations of the core services offered across your network.',
  },
  {
    icon: 'icon-clipboard-check',
    title: 'Required Lead Questions',
    body: 'Gather all essential customer details before routing or handing off an enquiry.',
  },
  {
    icon: 'icon-headset',
    title: 'Complaint Procedures',
    body: 'Handle customer issues by following your brand’s approved escalation workflow.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Approved Answers',
    body: 'Respond strictly using facts and messaging authorized by your brand.',
  },
]

const LOCAL = [
  {
    icon: 'icon-calendar',
    title: 'Opening Hours & Holidays',
    body: 'Reference the active operating schedule and holiday hours for each specific branch.',
  },
  {
    icon: 'icon-overlap',
    title: 'Service Areas & Availability',
    body: 'Verify the approved coverage zone and local service availability before confirming details.',
  },
  {
    icon: 'icon-calendar-check',
    title: 'Booking Calendars',
    body: 'Schedule appointments strictly according to each location’s permitted booking rules.',
  },
  {
    icon: 'icon-users',
    title: 'Local & Backup Contacts',
    body: 'Follow the designated contact priority list for routing messages and live transfers.',
  },
  {
    icon: 'icon-price-tag',
    title: 'Authorized Prices & Offers',
    body: 'Share branch-specific pricing or promotions only where your brand permits them.',
  },
]

const CHANGE_STEPS = [
  'Submit a change request',
  'Designated contact signs off',
  'Effective date logged',
  'Instructions verified',
]

function InstructionList({ items, theme }) {
  return (
    <ul className="list-none divide-y divide-gray-200">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-4 px-5 py-4 sm:px-6">
          <span
            className={`icon-mask ${item.icon} [--icon-size:1.3rem] flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${theme}`}
            aria-hidden="true"
          ></span>
          <span className="min-w-0">
            <h4 className="text-[1rem] font-bold leading-snug text-[#1b4332]">{item.title}</h4>
            <span className="mt-1 block text-base leading-relaxed text-gray-600">{item.body}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function FranchiseBrandStandards() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="franchise-standards-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-shield-check [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Brand consistency. Local knowledge.
          </p>
          <h2
            id="franchise-standards-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Unified Brand Standards.{' '}
            <br />
            Accurate Details for Every Branch.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Maintain a consistent greeting and service experience across your network while letting approved local
            details guide every call.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-7">
          <div className="overflow-hidden rounded-xl border border-gray-300/50 bg-white">
            <h3 className="icon-mask icon-shield-check [--icon-size:1.3rem] flex items-center gap-3 bg-[#1d4b37] px-5 py-4 text-[1.15rem] font-extrabold text-white before:flex-shrink-0 before:text-[#a8c47d] sm:px-6">
              Shared Brand Instructions
            </h3>
            <InstructionList items={SHARED} theme="bg-[#eef2e6] text-[#1b4332]" />
          </div>

          <div className="overflow-hidden rounded-xl border border-gray-300/50 bg-white">
            <h3 className="icon-mask icon-buildings-arrow [--icon-size:1.3rem] flex items-center gap-3 bg-[#c9dfb0] px-5 py-4 text-[1.15rem] font-extrabold text-[#1a2e35] before:flex-shrink-0 before:text-[#4f6630] sm:px-6">
              Location-Specific Instructions
            </h3>
            <InstructionList items={LOCAL} theme="bg-[#eef2e6] text-[#1b4332]" />
          </div>
        </div>

        <h3 className="mt-9 text-[1.3rem] font-extrabold text-[#1b4332]">Keep updates structured and approved.</h3>

        <ol className="mt-5 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANGE_STEPS.map((step, index) => (
            <li key={step} className="relative flex flex-col items-center text-center">
              {/* The connecting rule between markers, drawn only between them. */}
              {index < CHANGE_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[0.6rem] hidden h-px w-full bg-[#8CA365]/60 lg:block"
                ></span>
              )}
              <span
                aria-hidden="true"
                className="relative z-10 h-5 w-5 rounded-full border-2 border-[#8CA365] bg-[#f8f7f2]"
              ></span>
              <span className="mt-3 text-base font-bold text-[#1b4332]">{step}</span>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-center text-sm text-gray-600">
          Define in advance who can submit updates and who holds approval rights for network-wide versus local branch
          changes.
        </p>

        <div className="mt-6 flex flex-col items-start gap-5 rounded-xl bg-[#eef0e6] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[1.15rem] font-extrabold text-[#1b4332]">
            Consistent where it counts. Tailored where it matters.
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#1d4b37] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#164032]"
          >
            Build My Franchise Call Plan
          </Link>
        </div>
      </div>
    </section>
  )
}
