import Link from 'next/link'

// Section 6. The hero's "See a Sample Message" link targets this section.
const POINTS = [
  {
    icon: 'icon-chat',
    title: 'Who Called and Why',
    body: 'Know the caller\u2019s name and understand the reason behind their inquiry. This helps your team identify the request quickly and prepare before making a return call.',
  },
  {
    icon: 'icon-phone-chat',
    title: 'Contact Details for Easy Follow-Up',
    body: 'Receive the caller\u2019s phone number and any additional contact information agreed during setup. Your team can use these details to get back in touch without searching through missed calls.',
  },
  {
    icon: 'icon-doc-arrow',
    title: 'A Clear Next Step for Your Team',
    body: 'See which person or department should receive the message and what the caller needs. Your employees can review the request, decide on the next action and respond accordingly.',
  },
]

export default function MessageSample() {
  return (
    <section
      id="sample-message"
      className="w-full scroll-mt-28 bg-[#f8f7f2] py-14 md:py-16"
      aria-labelledby="message-sample-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-12">
          <div>
            <p className="icon-mask icon-mail [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
              Your messaging details we note
            </p>
            <h2
              id="message-sample-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-[#1b4332]"
            >
              Know Exactly{' '}
              <br />
              What Happened{' '}
              <br />
              During Every Call
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              A useful message should tell your team more than just who called. It should explain why the person
              called, how to contact them and what they would like your business to do next.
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
              Choose My Message Details
            </Link>
          </div>

          {/* The image is contained to the height of the points beside it
              rather than setting the row's height itself. */}
          <figure className="relative h-[26rem] overflow-hidden rounded-xl sm:h-[34rem] lg:h-full">
            <img
              src="/images/ss.jpeg"
              alt="A receptionist noting the details of a caller's message"
              width={911}
              height={1088}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </figure>
        </div>

        <p className="mt-8 border-t border-gray-300/50 pt-6 text-[1.05rem] font-bold text-[#1b4332]">
          Choose the questions that help your team follow up.
        </p>
      </div>
    </section>
  )
}
