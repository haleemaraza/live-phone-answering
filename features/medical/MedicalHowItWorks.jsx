import ProcessBand from '@/components/ProcessBand'

const STEPS = [
  {
    number: '01',
    icon: 'icon-phone-ring',
    title: 'Answer Using Your Practice Name',
    body: 'Our receptionists use your approved practice name and greeting. They listen to callers, understand why they are calling and follow your opening instructions to create a professional and welcoming first impression.',
    tag: 'Your practice greeting',
  },
  {
    number: '02',
    icon: 'icon-intake-list',
    title: 'Collect the Right Information',
    body: 'We ask your approved questions and record relevant details, such as caller names, contact numbers, preferred locations and reasons for calling. Your team receives clear, organised messages for easier follow-up.',
    tag: 'Agreed intake questions',
  },
  {
    number: '03',
    icon: 'icon-list-check',
    title: 'Follow Your Approved Call Plan',
    body: 'We follow your instructions for different call types, from appointment requests to after-hours enquiries. Each call is directed according to your agreed process, without receptionists making clinical decisions.',
    tag: 'Your booking and routing rules',
  },
  {
    number: '04',
    icon: 'icon-doc-arrow',
    title: 'Send Messages or Transfer Calls',
    body: 'We deliver messages through your approved channels or attempt call transfers when required. If the first contact is unavailable, we follow your backup instructions and record the actions taken.',
    tag: 'A clear handoff',
  },
]

const RULES = [
  'Agreed intake questions',
  'Appointment handling instructions',
  'On-call contact details',
  'Clear backup procedures',
]

export default function MedicalHowItWorks() {
  return (
    <ProcessBand
      headingId="medical-how-heading"
      badge="From first call to a clear next step"
      heading={
        <>
          How Our Medical Answering Service{' '}
          <br />
          Works &mdash; Steps We Follow
        </>
      }
      intro="A good answering service should feel like a natural extension of your practice. Once your call plan is agreed, our receptionists follow the same process for every call."
      steps={STEPS}
      ctaLabel="Plan My Medical Call Setup"
      footnote="All clinical decisions remain with your healthcare professionals."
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
                Your practice. Your process. Better call coordination.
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
            Appointment requests and confirmed bookings are always identified separately.
          </p>
        </div>
      </div>
    </ProcessBand>
  )
}
