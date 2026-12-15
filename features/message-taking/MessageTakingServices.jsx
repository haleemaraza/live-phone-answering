import Link from 'next/link'

// Section 3. Eight cards, four-up on large screens so both rows fill exactly.
const SERVICES = [
  {
    icon: 'icon-user-plus',
    title: 'New Customer Enquiries',
    body: 'First impressions matter when someone contacts your business for the first time. We collect their name, contact details and the service they are interested in so your sales team can review the enquiry and follow up.',
  },
  {
    icon: 'icon-user',
    title: 'Existing Customer Messages',
    body: 'Give your existing customers an easy way to reach your team. Our receptionists record their questions, concerns and relevant account details, then pass the message to the right contact for a helpful response.',
  },
  {
    icon: 'icon-price-tag',
    title: 'Quote and Estimate Requests',
    body: 'When customers want a price or estimate, we capture the type of work they need and their preferred callback details. Your team receives the information needed to review the request and prepare a response.',
  },
  {
    icon: 'icon-calendar-chat',
    title: 'Appointment and Booking Requests',
    body: 'Customers may call to request a new appointment, change an existing booking or cancel a visit. We record their preferences and pass the request to your scheduling team for review and confirmation.',
  },
  {
    icon: 'icon-briefcase',
    title: 'Supplier and Partner Calls',
    body: 'Keep important business conversations from getting lost. We collect the caller\u2019s company name, contact information and reason for calling, along with the person or department they want to reach.',
  },
  {
    icon: 'icon-report',
    title: 'Billing and Account Enquiries',
    body: 'Billing questions and account requests need to reach the right person. We record the caller\u2019s details and the reason for their enquiry, then forward the message to your designated billing or support contact.',
  },
  {
    icon: 'icon-phone-forward',
    title: 'Service and Follow-Up Requests',
    body: 'When customers call for an update, we capture what they are waiting for and how they can be reached. Your team can review the message and respond without having to collect the details again.',
  },
  {
    icon: 'icon-users',
    title: 'Employee and Department Messages',
    body: 'Make internal communication easier by directing messages to the right department. Whether someone needs HR, sales, accounts or management, we record their request and send it to the agreed recipient.',
  },
]

const AUDIENCES = ['New customers', 'Existing customers', 'Business partners', 'Employees and departments']

export default function MessageTakingServices() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="message-taking-services-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-doc-reply [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Message taking services for multiple businesses
          </p>
          <h2
            id="message-taking-services-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            What Types of Business{' '}
            <br />
            Calls Can We Handle?
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            We capture quotes, call back, business and service requests and pass the details to the right person.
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
              Every Call Has a Reason. Make Sure Nothing Gets Missed.
            </span>
            <span className="mt-1 block text-base text-white/70">
              Tell us what information your team needs, and we&rsquo;ll build a message-taking process around your
              business.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Message Taking Plan
          </Link>
        </div>

        {/* Keeps the scope honest: a request recorded is not a confirmed
            booking or an answered account question. */}
        <p className="mt-5 text-center text-sm text-gray-600">
          Appointment and account requests are recorded for your team to review.
        </p>
      </div>
    </section>
  )
}
