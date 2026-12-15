import Link from 'next/link'

const REASONS = [
  {
    icon: 'icon-sliders',
    title: 'A Greeting That Sounds Like Your Business',
    body: 'Your callers hear your business name and approved greeting when they reach our receptionists. This creates a familiar experience and helps customers feel they are speaking with someone who represents your company.',
  },
  {
    icon: 'icon-phone-chat',
    title: 'Accurate Caller Information',
    body: 'We collect the contact details and answers your team needs. Our receptionists check important information with callers where possible, helping reduce missing details and making it easier for employees to return calls.',
  },
  {
    icon: 'icon-mail',
    title: 'Messages Sent to the Right Person',
    body: 'Not every enquiry belongs with the same employee. We agree on message recipients during setup so sales enquiries, customer requests and internal messages can reach the appropriate person or department.',
  },
  {
    icon: 'icon-clipboard-check',
    title: 'Clear Rules for Every Call',
    body: 'You decide what receptionists should ask, what information they can share and which questions need your team\u2019s attention. This gives your business a clear process without making promises your team has not approved.',
  },
  {
    icon: 'icon-layers',
    title: 'A Setup That Fits Your Business',
    body: 'Every company handles customer calls differently. We review your phone forwarding, coverage hours, message fields and delivery preferences to create a process that works with your existing way of doing business.',
  },
  {
    icon: 'icon-pencil-circle',
    title: 'Flexible Instructions as You Grow',
    body: 'Your message-taking needs may change as your team expands or services develop. You can review and update your approved questions, recipients and coverage preferences to keep the service aligned with your business.',
  },
]

export default function MessageTakingWhyChooseUs() {
  return (
    <section className="w-full bg-[#1b4332] py-14 md:py-16" aria-labelledby="message-taking-why-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="icon-mask icon-shield-check [--icon-size:1rem] inline-flex items-center gap-2 bg-white/10 text-[#a8c47d] rounded-full text-sm font-semibold px-4 py-1.5">
              Why work with Live Phone Answering
            </p>
            <h2
              id="message-taking-why-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-white"
            >
              Why Businesses Choose{' '}
              <br />
              Live Phone Answering{' '}
              <br />
              for Message Taking
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/70 lg:pt-14">
            A message-taking service should understand how your business handles calls and give your team the right
            information to respond. That&rsquo;s why we build each message-taking process around your instructions.
          </p>
        </div>

        <ul className="mt-9 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title} className="h-full rounded-xl bg-[#f7f7f0] p-6">
              <span
                className={`icon-mask ${reason.icon} [--icon-size:1.9rem] block text-[#4f6630]`}
                aria-hidden="true"
              ></span>
              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{reason.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-gray-600">{reason.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-col items-start gap-5 border-t border-[#8CA365]/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.4rem] font-extrabold text-white">
              Better Call Handling Starts With Clear Instructions.
            </span>
            <span className="mt-1 block text-lg text-[#a8c47d]">
              Let&rsquo;s create a message-taking plan that gives your callers a helpful response and your team the
              information it needs.
            </span>
          </p>

          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Create My Custom Message Plan
          </Link>
        </div>
      </div>
    </section>
  )
}
