import Link from 'next/link'

// Eight cards, so the grid runs on six columns: the first six sit three-up and
// the last two split the final row instead of leaving an empty third.
const SERVICES = [
  {
    icon: 'icon-user-plus',
    title: 'New Patient Calls and Enquiries',
    body: 'We collect new callers’ names, contact details, preferred locations and service interests. Your team receives the information needed to follow up and help potential patients take the next step.',
  },
  {
    icon: 'icon-calendar-refresh',
    title: 'Appointment Bookings and Changes',
    body: 'We handle appointment requests, changes and cancellations according to your service plan and system permissions. Our receptionists follow your instructions and clearly identify requests and confirmed bookings.',
  },
  {
    icon: 'icon-doc-reply',
    title: 'Messages from Existing Patients',
    body: 'We record patient details, reasons for calling and callback requests. Messages are sent to the appropriate person so your staff can review the enquiry and respond.',
  },
  {
    icon: 'icon-moon',
    title: 'After-Hours and On-Call Calls',
    body: 'We follow your approved after-hours contact order, retry instructions and backup routes. Calls requiring attention are directed to the right contact, with actions recorded for your team.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Referral and Document Requests',
    body: 'We collect details about referral enquiries, medical documents and administrative requests. Each enquiry is passed to the responsible staff member without making decisions about clinical documents.',
  },
  {
    icon: 'icon-clipboard-check',
    title: 'Prescription and Test Result Enquiries',
    body: 'We record calls about prescriptions, test results and other clinical matters. Requests are directed to your designated healthcare professionals. Our receptionists do not provide medical advice or interpret results.',
  },
  {
    icon: 'icon-price-tag',
    title: 'Billing and General Practice Questions',
    body: 'We answer approved questions about fees, payment arrangements, office hours and practice policies using your supplied information. Enquiries requiring account access or staff assistance are passed to the right team.',
  },
  {
    icon: 'icon-phone-chat',
    title: 'Calls from Clinicians and Healthcare Partners',
    body: 'We handle calls from healthcare providers, laboratories, referral partners and professional organisations. Our receptionists collect caller details and follow your instructions for transfers or message delivery.',
  },
]

const AUDIENCES = ['New patients', 'Existing patients', 'Clinicians', 'Practice teams']

export default function MedicalServices() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="medical-services-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-medical-cross [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Medical answering service for clinics
          </p>
          <h2
            id="medical-services-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Complete Call Support{' '}
            <br />
            for Your Medical Practice
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Our medical receptionists handle different types of administrative calls using your approved instructions.
            We collect the information your team needs and make sure each enquiry reaches the right person.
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

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => (
            <li
              key={service.title}
              className={`relative flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6 ${
                index >= SERVICES.length - 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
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
                Your practice. Your priorities. Better call handling.
              </span>
              <span className="mt-1 block text-base text-white/70">
                Choose the types of calls you need covered and the tasks you want our receptionists to handle.
              </span>
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Medical Call Plan
          </Link>
        </div>

        {/* Keeps the scope honest: reception support, not clinical care. */}
        <p className="mt-5 text-center text-sm text-gray-600">
          Our receptionists follow your approved instructions. All clinical decisions stay with your healthcare team.
        </p>
      </div>
    </section>
  )
}
