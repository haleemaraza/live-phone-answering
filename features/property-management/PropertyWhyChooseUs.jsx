import Link from 'next/link'

const REASONS = [
  {
    icon: 'icon-sliders',
    title: 'A Call Plan Designed Around Your Properties',
    body: 'Set up individual greetings, questions and contact details for each property. Make sure rental enquiries, tenant calls and owner messages reach the right people.',
  },
  {
    icon: 'icon-list-check',
    title: 'Escalation Rules Set by Your Team',
    body: 'Decide which calls need immediate attention, who should receive them and which backup contact to use. Our receptionists follow the instructions you provide.',
  },
  {
    icon: 'icon-report',
    title: 'Clear Records of Every Call',
    body: 'Get useful information about the caller, property, unit number and reason for calling. You can also see which contacts were reached and what happened next.',
  },
  {
    icon: 'icon-phone-forward',
    title: 'A Clear Process for Passing Calls to Your Team',
    body: "Decide when we should send a message and when we should attempt a call transfer. If someone isn’t available, we’ll follow your agreed backup process.",
  },
  {
    icon: 'icon-layers',
    title: 'Setup That Fits Your Existing Workflow',
    body: "We’ll review your phone forwarding, message delivery and required software tasks before getting started. Available options are confirmed and agreed call routes are tested.",
  },
  {
    icon: 'icon-pencil-circle',
    title: 'Updated Instructions as Your Business Changes',
    body: 'When you add properties, change contacts or update your procedures, your call instructions can be reviewed too. This helps keep your reception support in line with your current operations.',
  },
]

export default function PropertyWhyChooseUs() {
  return (
    <section className="w-full bg-[#1b4332] py-14 md:py-16" aria-labelledby="property-why-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="icon-mask icon-shield-check [--icon-size:1rem] inline-flex items-center gap-2 bg-white/10 text-[#a8c47d] rounded-full text-sm font-semibold px-4 py-1.5">
              Why choose to work with us
            </p>
            <h2
              id="property-why-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-white"
            >
              Property Management Answering{' '}
              <br />
              Support Built Around{' '}
              <br />
              Your Business
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/70 lg:pt-14">
            We learn how your team operates and create a call handling process that makes it easier to manage incoming
            calls and follow up on important requests.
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
              Your properties. Your way of working. A more organized way to handle calls.
            </span>
            <span className="mt-1 block text-lg text-white/70">
              Let&rsquo;s create a call plan that works for your tenants, owners and rental enquiries.
            </span>
          </p>

          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Property Call Plan
          </Link>
        </div>
      </div>
    </section>
  )
}
