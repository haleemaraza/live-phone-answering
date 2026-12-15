import Link from 'next/link'

const POINTS = [
  {
    icon: 'icon-phone-chat',
    title: 'A Friendly Business Greeting',
    body: 'Every call starts with the greeting you approve. Our receptionists introduce your business professionally, helping customers feel welcome and confident that they have reached the right place.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Questions That Collect the Right Details',
    body: 'We follow your agreed call instructions to understand what each caller needs. This may include their contact information, reason for calling, service request and preferred callback time.',
  },
  {
    icon: 'icon-doc-arrow',
    title: 'Clear and Helpful Next Steps',
    body: 'Our receptionists explain the next step using your approved wording. They can record requests and tell callers how your business handles follow-up without promising appointments or callbacks that have not been confirmed.',
  },
]

export default function MessageTakingReceptionist() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="message-taking-receptionist-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch gap-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="icon-mask icon-headset [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
              Friendly receptionists for your message taking
            </p>

            <h2
              id="message-taking-receptionist-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-[#1b4332]"
            >
              Real People Answering{' '}
              <br />
              Your Business Calls{' '}
              <br />
              and Taking Messages
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              When customers call, they want to speak with someone who listens and understands why they are calling.
              Our virtual receptionists provide a friendly first response, follow your instructions and make sure
              important messages reach your team.
            </p>

            <ul className="mt-6 list-none space-y-5">
              {POINTS.map((point) => (
                <li key={point.title} className="flex items-start gap-4">
                  <span
                    className={`icon-mask ${point.icon} [--icon-size:1.4rem] flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[#eef2e6] text-[#4f6630]`}
                    aria-hidden="true"
                  ></span>
                  <span className="min-w-0">
                    <h3 className="text-[1.02rem] font-bold leading-snug text-[#1b4332]">{point.title}</h3>
                    <span className="mt-1 block text-base leading-relaxed text-gray-600">{point.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              prefetch={false}
              href="/contact-us"
              className="icon-mask icon-arrow-right [--icon-size:0.9rem] mt-7 inline-flex flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
            >
              Get Professional Message Taking Support
            </Link>
          </div>

          {/* Photo grows to match the column beside it, so the two stay level. */}
          <figure className="overflow-hidden rounded-xl">
            <img
              src="/images/office-receptionists.webp"
              alt="A virtual receptionist wearing a headset taking a message in a business owner's name"
              width={1200}
              height={1200}
              loading="lazy"
              decoding="async"
              className="h-full min-h-[20rem] w-full object-cover"
            />
          </figure>
        </div>

        {/* Internal link out to the broader service, as in the design. */}
        <div className="mt-8 flex flex-col items-start gap-5 rounded-xl bg-[#1d4b37] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="border-l-4 border-[#a8c47d] pl-5">
            <span className="block text-[1.2rem] font-extrabold text-white">
              Need More Than a Message Taking Service?
            </span>
            <span className="mt-1 block text-base text-white/70">
              Explore our virtual receptionist services for additional call handling, customer enquiries, appointment
              scheduling and lead capture.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/virtual-receptionist"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 text-base font-bold text-[#a8c47d] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Explore Our Virtual Receptionist Services
          </Link>
        </div>
      </div>
    </section>
  )
}
