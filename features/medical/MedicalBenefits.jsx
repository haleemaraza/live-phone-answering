import Link from 'next/link'

const BENEFITS = [
  {
    icon: 'icon-user-plus',
    title: 'Capture More New Patient Enquiries',
    body: 'We answer incoming calls and collect patient interests, preferred locations and callback details. Your team gets the information needed to review enquiries and follow up with potential patients.',
  },
  {
    icon: 'icon-calendar-check',
    title: 'Make Appointment Follow-Ups Easier',
    body: 'We handle appointment requests, changes and cancellations according to your instructions. Where authorised and supported, we can also manage direct bookings, keeping requests and confirmed appointments clearly identified.',
  },
  {
    icon: 'icon-doc-reply',
    title: 'Keep Patient Messages Clear and Complete',
    body: 'We collect caller details, reasons for calling and other important information. Messages are sent through your approved channels, helping your team respond without chasing missing details.',
  },
  {
    icon: 'icon-buildings-arrow',
    title: 'Maintain Consistency Across Locations',
    body: 'We follow location-specific greetings, office hours, contact details and call routing instructions. This helps patients reach the right team and ensures a consistent experience across your practice locations.',
  },
]

export default function MedicalBenefits() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="medical-benefits-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-smile [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Key benefits for healthcare practices
          </p>
          <h2
            id="medical-benefits-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Better Patient Communication.{' '}
            <br />
            Less Work for Your Staff.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Your reception team has more to do than answer the phone. They welcome patients, manage appointments,
            answer questions and support daily practice operations.
          </p>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            When calls keep interrupting these tasks, it becomes harder to give every patient the attention they
            deserve. A medical answering service provides extra support by handling incoming calls and organising
            messages while your team focuses on its other responsibilities.
          </p>
        </div>

        {/* The photo card spans both rows beside the 2x2 of benefits. */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <figure className="flex flex-col overflow-hidden rounded-xl sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <span className="relative block min-h-[14rem] flex-grow">
              <img
                src="/images/real-human-empathy-live-phone-answering-service.webp"
                alt="A practice manager working at a laptop without being interrupted by the phone"
                width={1200}
                height={1200}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </span>
            <figcaption className="bg-[#1d4b37] px-6 py-6">
              <span className="block text-[1.35rem] font-extrabold leading-tight text-white">
                More room to focus on the{' '}
                <br />
                people already in your practice
              </span>
              <span className="mt-2 block text-base leading-relaxed text-white/70">
                Our receptionists handle agreed incoming calls, collect patient information and pass messages to the
                right team member.
              </span>
              <span className="mt-5 flex items-center gap-4 border-t border-white/15 pt-4">
                <span
                  className="icon-mask icon-clock [--icon-size:1.6rem] flex-shrink-0 border-r border-white/20 pr-4 text-[#a8c47d]"
                  aria-hidden="true"
                ></span>
                <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#a8c47d]">
                  Reliable support for your team
                </span>
              </span>
            </figcaption>
          </figure>

          {BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`icon-mask ${benefit.icon} [--icon-size:1.5rem] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                  aria-hidden="true"
                ></span>
                <h3 className="text-[1.05rem] font-bold leading-snug text-[#1b4332]">{benefit.title}</h3>
              </div>
              <p className="mt-4 flex-grow text-base leading-relaxed text-gray-600">{benefit.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-start gap-5 rounded-xl bg-[#eef0e6] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[1.15rem] font-extrabold text-[#1b4332]">
            Keep your practice focused. Keep your callers informed.
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#1d4b37] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#164032]"
          >
            Plan My Medical Call Support
          </Link>
        </div>
      </div>
    </section>
  )
}
