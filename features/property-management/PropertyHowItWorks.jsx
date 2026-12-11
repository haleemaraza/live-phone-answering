import ProcessBand from '@/components/ProcessBand'

const STEPS = [
  {
    number: '01',
    icon: 'icon-phone-ring',
    title: 'Answer Every Call',
    body: 'When a tenant, landlord or potential renter contacts your business, a live receptionist answers using your business name, welcomes the caller and finds out which property they are calling about and why.',
    tag: 'Your business greeting',
  },
  {
    number: '02',
    icon: 'icon-intake-list',
    title: 'Collect Important Information',
    body: 'We ask the questions you approve and record the caller’s contact details, property or unit number, and the reason for their call. These details help your team clearly understand each enquiry.',
    tag: 'Property-specific details',
  },
  {
    number: '03',
    icon: 'icon-check-search',
    title: 'Follow Your Instructions',
    body: 'Whether someone needs to book a viewing, report a maintenance issue or speak with an on-call manager, we follow your agreed call handling process. This gives your business a consistent process for handling incoming communication.',
    tag: 'Your call routing and urgency rules',
  },
  {
    number: '04',
    icon: 'icon-doc-arrow',
    title: 'Send the Message or Connect the Caller',
    body: 'We deliver a clear message or transfer the call to the right person. If the first contact is unavailable, we follow your backup instructions. Your team receives the caller’s details and information about the action taken.',
    tag: 'A clear next step for every call',
  },
]

const RULES = ['Property details', 'Approved answers', 'On-call contacts', 'Backup contact routes']

export default function PropertyHowItWorks() {
  return (
    <ProcessBand
      headingId="property-how-heading"
      badge="From the first call to the right next step"
      heading={
        <>
          How Our Property Management{' '}
          <br />
          Answering Service Works
        </>
      }
      intro="Before we start answering calls, we learn about your properties, preferred greeting, contact people and call handling instructions."
      steps={STEPS}
      ctaLabel="Plan My Property Call Setup"
      footnote="Tell us what you manage and how you want calls handled."
    >
      {/* Outlined rather than filled, so the bar reads as part of the dark band. */}
      <div className="mt-9 rounded-xl border border-[#8CA365]/50 px-6 py-5">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-8">
          <div className="flex items-start gap-5">
            <span
              className="icon-mask icon-sliders [--icon-size:2rem] mt-1 flex-shrink-0 text-[#a8c47d]"
              aria-hidden="true"
            ></span>
            <div className="min-w-0">
              <p className="text-[1.15rem] font-extrabold text-white">
                Your properties. Your instructions. Our receptionists.
              </p>
              <ul className="mt-2 flex list-none flex-wrap items-center gap-x-2 gap-y-1 text-base text-white/70">
                {RULES.map((rule, index) => (
                  <li key={rule} className="flex items-center gap-2">
                    {rule}
                    {index < RULES.length - 1 && (
                      <span aria-hidden="true" className="text-[#8CA365]">
                        &bull;
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-base leading-relaxed text-white/70 lg:border-l lg:border-white/15 lg:pl-8">
            Your team receives the caller&rsquo;s information along with the details of the action taken and the
            handoff status.
          </p>
        </div>
      </div>
    </ProcessBand>
  )
}
