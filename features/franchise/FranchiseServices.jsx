import Link from 'next/link'

// Section 3. Eight cards, four-up on large screens so both rows fill exactly.
const SERVICES = [
  {
    icon: 'icon-user-plus',
    title: '1. New Customer Enquiries',
    body: 'Every new enquiry is an opportunity to connect with a potential customer. Our receptionists answer questions using your approved information and collect important details, such as the service requested, location and contact number. We then pass the enquiry to the right franchise team so they can follow up and help the customer take the next step.',
  },
  {
    icon: 'icon-calendar-refresh',
    title: '2. Appointments and Changes',
    body: 'Make it easier for customers to book, change or ask about appointments. Our receptionists follow each location’s calendar and approved booking rules when handling these requests. We collect the necessary details, record booking or rescheduling requests and share them with the right team.',
  },
  {
    icon: 'icon-buildings-arrow',
    title: '3. Location and Territory Routing',
    body: 'Not every customer needs to speak with the same branch. We check the caller’s location, service area or preferred franchise before directing their request. By following your agreed routing instructions, we help customers reach the right team without unnecessary transfers.',
  },
  {
    icon: 'icon-moon',
    title: '4. After-Hours and Overflow Calls',
    body: 'Customer calls don’t always come in during regular business hours. We can answer calls when your local teams are busy, unavailable or closed. Our receptionists follow your after-hours and overflow instructions, collect messages and contact approved backup contacts when needed.',
  },
  {
    icon: 'icon-filter-check',
    title: '5. Lead Capture and Qualification',
    body: 'A new lead needs the right attention and follow-up. Our receptionists ask approved questions to understand what the customer needs, when they need the service and whether it falls within your service area. We record the answers and pass the information to the appropriate franchise team.',
  },
  {
    icon: 'icon-doc-reply',
    title: '6. Existing Customer Messages',
    body: 'Your existing customers may call with questions about bookings, ongoing jobs or their accounts. Our receptionists listen, collect the relevant details and record each message clearly. We then send it to the team responsible for handling the request.',
  },
  {
    icon: 'icon-bell',
    title: '7. Complaints and Escalations',
    body: 'When a customer has a problem, they need to know someone is listening. Our receptionists record the concern, collect the necessary details and follow your approved escalation process. Depending on the situation, we direct the call or message to the local manager, head office or designated backup contact.',
  },
  {
    icon: 'icon-briefcase',
    title: '8. Franchise Development Enquiries',
    body: 'Interested franchise partners may contact your business to learn about available opportunities. Our receptionists collect their contact details, record their questions and ask any approved initial screening questions. We then forward the information to your franchise development team for follow-up.',
  },
]

const AUDIENCES = ['Franchisors', 'Multi-unit owners', 'Franchisees', 'Local teams']

export default function FranchiseServices() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="franchise-services-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-headset [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Franchise answering services
          </p>
          <h2
            id="franchise-services-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Franchise Calls{' '}
            <br />
            We Can Help You Manage
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Give every customer a clear and helpful response, no matter which franchise location they call. Our
            receptionists handle new enquiries, appointment requests, customer messages and more, following your
            approved call-handling instructions.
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
          <p className="flex items-start gap-4">
            <span
              className="icon-mask icon-headset [--icon-size:1.6rem] mt-0.5 flex-shrink-0 text-[#a8c47d]"
              aria-hidden="true"
            ></span>
            <span className="min-w-0">
              <span className="block text-[1.15rem] font-extrabold text-white">
                Your brand. Every location. One clear call plan.
              </span>
              <span className="mt-1 block text-base text-white/70">
                Choose the call types, locations and support tasks your franchise network needs.
              </span>
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Franchise Call Plan
          </Link>
        </div>

        {/* What a given plan supports is agreed at setup, so the cards describe
            tasks rather than promise all of them. */}
        <p className="mt-5 text-center text-sm text-gray-600">
          All calls are handled according to your approved brand guidelines and location-specific instructions.
        </p>
      </div>
    </section>
  )
}
