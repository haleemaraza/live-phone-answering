import Link from 'next/link'

// Section 4: photo on the left, four benefits in a 2x2 beside it.
const BENEFITS = [
  {
    icon: 'icon-filter-check',
    title: 'Fewer Interruptions During the Day',
    body: 'Your team doesn\u2019t have to stop working every time the phone rings. Our receptionists handle incoming calls, collect the information and send messages so employees can stay focused on their work.',
  },
  {
    icon: 'icon-check-search',
    title: 'Better Prepared Callbacks',
    body: 'Returning a call is easier when you already know who contacted you and what they need. Each message includes the agreed caller details, reason for calling and callback information.',
  },
  {
    icon: 'icon-chat',
    title: 'A Professional First Impression',
    body: 'Every caller deserves a polite and helpful response, even when your office is busy. Our receptionists follow your approved greeting and represent your business in a friendly, professional way.',
  },
  {
    icon: 'icon-users',
    title: 'Better Communication Across Your Team',
    body: 'Messages can be directed to the right person or department instead of sitting in one inbox. This makes it easier for your employees to see what needs attention and handle customer requests.',
  },
]

export default function MessageTakingBenefits() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="message-taking-benefits-heading">
      <div className="site-container">
        <p className="icon-mask icon-smile [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
          Benefits of our message taking service
        </p>
        <h2
          id="message-taking-benefits-heading"
          className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
        >
          Spend Less Time Answering Calls{' '}
          <br />
          and More Time Running Your Business
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-gray-600">
          Constant phone calls can interrupt important work, delay projects and make it harder to serve customers.
          Our business message taking service gives your callers a helpful response while your team stays focused on
          its priorities.
        </p>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-10">
          <figure className="overflow-hidden rounded-xl">
            <img
              src="/images/real-human-empathy-live-phone-answering-service.webp"
              alt="A business owner working at a laptop without being interrupted by the phone"
              width={1200}
              height={1200}
              loading="lazy"
              decoding="async"
              className="h-full min-h-[18rem] w-full object-cover"
            />
          </figure>

          <ul className="grid list-none grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <li key={benefit.title}>
                <span
                  className={`icon-mask ${benefit.icon} [--icon-size:1.5rem] flex h-11 w-11 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                  aria-hidden="true"
                ></span>
                <h3 className="mt-3 text-[1.05rem] font-bold leading-snug text-[#1b4332]">{benefit.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">{benefit.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 border-t border-gray-300/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[1.15rem] font-extrabold text-[#1b4332]">
            Let Your Team Focus. We&rsquo;ll Take Care of the Messages.
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Get Started With Message Taking
          </Link>
        </div>
      </div>
    </section>
  )
}
