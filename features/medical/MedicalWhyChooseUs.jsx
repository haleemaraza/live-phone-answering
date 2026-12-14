import Link from 'next/link'

const REASONS = [
  {
    icon: 'icon-sliders',
    title: 'A Call Handling Plan Built Around Your Practice',
    body: 'Every healthcare practice has its own way of managing calls. We take time to understand your workflow, preferred greeting, intake questions, appointment instructions and contact details. Our receptionists follow these agreed procedures to make sure incoming calls are handled consistently and fit naturally into your daily operations.',
  },
  {
    icon: 'icon-phone-forward',
    title: 'Reliable On-Call and Backup Contacts',
    body: 'Some calls need to reach a specific clinician or staff member, especially when your regular reception team is unavailable. We agree on contact priorities, retry instructions and backup options before the service begins. Our receptionists follow these instructions and record contact attempts so your team knows who was reached and what happened next.',
  },
  {
    icon: 'icon-report',
    title: 'Detailed Call Records and Messages',
    body: 'Your team needs clear information to understand each enquiry and decide what to do next. We capture caller names, contact details, reasons for calling and any other information you request. Messages are delivered through your approved channels, making it easier for your staff to review enquiries, return calls and manage follow-ups.',
  },
  {
    icon: 'icon-doc-check',
    title: 'Clear Boundaries for Patient Enquiries',
    body: 'Not every patient question should be answered by a receptionist. We establish clear guidelines on which routine enquiries our team can handle and which must be directed to a qualified healthcare professional. Questions about medical results, prescriptions, diagnosis or treatment decisions are passed to your team without offering clinical advice.',
  },
  {
    icon: 'icon-layers',
    title: 'Setup That Fits Your Existing Systems',
    body: 'Adding an answering service should not make your current processes more complicated. We review your phone forwarding, appointment access, message delivery preferences and software requirements before getting started. We also discuss available integrations, required permissions and supported tasks so your team understands how everything will work before the service goes live.',
  },
  {
    icon: 'icon-pencil-circle',
    title: 'Updated Instructions as Your Practice Grows',
    body: 'Your practice details and daily procedures may change over time. You might add new clinicians, adjust office hours, open another location or update appointment procedures. You can share these changes with us so we can keep contact lists, approved answers and call handling instructions up to date.',
  },
]

export default function MedicalWhyChooseUs() {
  return (
    <section className="w-full bg-[#1b4332] py-14 md:py-16" aria-labelledby="medical-why-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="icon-mask icon-shield-check [--icon-size:1rem] inline-flex items-center gap-2 bg-white/10 text-[#a8c47d] rounded-full text-sm font-semibold px-4 py-1.5">
              Why choose Live Phone Answering
            </p>
            <h2
              id="medical-why-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-white"
            >
              Why Choose Us for{' '}
              <br />
              Medical Answering?
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/70 lg:pt-14">
            Your healthcare practice has its own way of managing appointments, patient enquiries and daily calls. You
            need an answering service that understands those differences instead of using the same script for every
            business.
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
              Your practice. Your standards. Better call handling.
            </span>
            <span className="mt-1 block text-lg text-white/70">
              Let&rsquo;s create a call handling process that keeps your team informed and patient enquiries organized.
            </span>
          </p>

          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Build My Medical Call Plan
          </Link>
        </div>
      </div>
    </section>
  )
}
