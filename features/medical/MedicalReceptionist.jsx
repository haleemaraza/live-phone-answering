import Link from 'next/link'

const POINTS = [
  {
    icon: 'icon-chat',
    title: 'Your Practice Name and Greeting',
    body: 'Our receptionists answer calls using your practice name and approved greeting. You can set the tone, wording and information callers should hear to keep every interaction consistent.',
  },
  {
    icon: 'icon-intake-list',
    title: 'Attentive Administrative Intake',
    body: 'We follow your approved questions to collect appointment requests, contact details, service enquiries and messages for specific clinicians. Your team receives clear records for easy follow-up.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Answers from Current Guidance',
    body: 'We use your approved information to answer routine questions about office hours, locations, fees and appointment procedures. Anything outside our scope is passed to your team.',
  },
  {
    icon: 'icon-phone-forward',
    title: 'Clear Messages and Handoffs',
    body: 'We record important details, deliver messages through your preferred channels and follow your instructions for call transfers and backup contacts.',
  },
]

const FOOTER_ITEMS = [
  { icon: 'icon-users', label: 'New patient enquiries' },
  { icon: 'icon-calendar', label: 'Appointment requests' },
  { icon: 'icon-mail', label: 'Practice messages' },
]

export default function MedicalReceptionist() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="medical-receptionist-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch gap-9 lg:grid-cols-2 lg:gap-12">
          {/* Photo grows to match the column beside it, so the two stay level. */}
          <figure className="relative flex flex-col overflow-hidden rounded-xl">
            <span className="relative block min-h-[20rem] flex-grow">
              <img
                src="/images/zero-bot-frustration-live-answering-service.webp"
                alt="A virtual receptionist wearing a headset answering a call for a healthcare practice"
                width={1200}
                height={1200}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#c9dfb0] px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#1a2e35] shadow-sm">
                Your clinic&rsquo;s name. Your approved greeting.
              </span>
            </span>

            <figcaption className="bg-[#1d4b37] px-6 py-6">
              <span className="block rounded-lg bg-white px-5 py-4">
                <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#5f7a3a]">
                  Illustrative example appointment enquiry
                </span>
                <span className="mt-2 block text-base leading-relaxed text-gray-700">
                  <span className="font-bold text-[#1a2e35]">Caller:</span> &ldquo;I&rsquo;d like to move my
                  appointment from Wednesday to Saturday, will it be okay?&rdquo;
                </span>
                <span className="mt-2 block text-base leading-relaxed text-gray-700">
                  <span className="font-bold text-[#1a2e35]">Receptionist:</span> &ldquo;Of course. I&rsquo;ll check
                  the practice&rsquo;s availability for Saturday. If the slot is available, you will receive
                  confirmation.&rdquo;
                </span>
                <span className="mt-2 block text-sm italic text-gray-600">Illustrative conversation</span>
              </span>
            </figcaption>
          </figure>

          <div>
            <p className="icon-mask icon-headset [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
              Healthcare virtual receptionist
            </p>

            <h2
              id="medical-receptionist-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-[#1b4332]"
            >
              A Trusted Receptionist{' '}
              <br />
              for Your Medical Practice
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              A helpful first conversation can make a real difference to how patients feel about contacting your
              practice.
            </p>

            <ul className="mt-6 list-none divide-y divide-gray-300/50 border-t border-gray-300/50">
              {POINTS.map((point) => (
                <li key={point.title} className="flex items-start gap-4 py-4">
                  <span
                    className={`icon-mask ${point.icon} [--icon-size:1.3rem] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#eef2e6] text-[#4f6630]`}
                    aria-hidden="true"
                  ></span>
                  <span className="min-w-0">
                    <span className="block text-[1rem] font-bold leading-snug text-[#1b4332]">{point.title}</span>
                    <span className="mt-1 block text-base leading-relaxed text-gray-600">{point.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              prefetch={false}
              href="/contact-us"
              className="icon-mask icon-arrow-right [--icon-size:1rem] mt-6 flex w-full flex-row-reverse items-center justify-center gap-3 rounded-lg bg-[#1d4b37] px-7 py-4 text-[1rem] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#164032]"
            >
              Plan My Receptionist Support
            </Link>

            <p className="mt-3 text-base text-[#5f7a3a]">
              Your greeting. Your instructions. A consistent first response.
            </p>
          </div>
        </div>

        <ul className="mt-9 grid list-none grid-cols-1 gap-4 border-t border-gray-300/50 pt-6 sm:grid-cols-3">
          {FOOTER_ITEMS.map((item) => (
            <li key={item.label} className="flex items-center justify-center gap-3">
              <span
                className={`icon-mask ${item.icon} [--icon-size:1.25rem] flex-shrink-0 text-[#4f6630]`}
                aria-hidden="true"
              ></span>
              <span className="text-base font-semibold text-[#1a2e35]">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
