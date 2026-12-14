import ProcessBand from '@/components/ProcessBand'

const STEPS = [
  {
    number: '01',
    icon: 'icon-headset',
    title: '01. Greet Callers in Your Brand Name',
    body: 'A dedicated receptionist answers using your approved brand greeting to create a welcoming, consistent first impression. They listen carefully, build rapport and quickly identify the exact reason the customer is calling your business today.',
    tag: 'Your approved greeting',
  },
  {
    number: '02',
    icon: 'icon-id-card',
    title: '02. Confirm the Location and Details',
    body: 'The receptionist identifies the nearest branch or verifies the customer’s service address against your directory. They carefully collect all required contact information, service needs and notes so your local team has full context immediately.',
    tag: 'The right local details',
  },
  {
    number: '03',
    icon: 'icon-list-check',
    title: '03. Follow Your Call Instructions',
    body: 'Using your agreed brand guidelines and location-specific rules, the receptionist handles the request accurately. Whether scheduling an appointment, taking a detailed message or transferring the caller live, every action aligns with your approved protocols.',
    tag: 'Your permitted tasks',
  },
  {
    number: '04',
    icon: 'icon-doc-check',
    title: '04. Deliver a Clear Next Step',
    body: 'Once the call wraps up, the receptionist routes the enquiry straight to the designated team. They log whether a booking, live transfer or message was completed so everyone knows the exact status and follow-up plan.',
    tag: 'A clearly recorded outcome',
  },
]

export default function FranchiseHowItWorks() {
  return (
    <ProcessBand
      headingId="franchise-how-heading"
      badge="How it works"
      heading={
        <>
          How Our Franchise Answering{' '}
          <br />
          Service Works
        </>
      }
      intro="From your approved greeting to a seamless handoff, every call follows the exact workflow designed for your franchise network."
      steps={STEPS}
      ctaLabel="Plan My Franchise Call Setup"
    >
      {/* Outlined rather than filled, so the bar reads as part of the dark band. */}
      <div className="mt-9 rounded-xl border border-[#8CA365]/50 px-6 py-5">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="min-w-0">
            <span className="block text-[1.3rem] font-extrabold text-white">
              One brand. Local instructions. A clear handoff.
            </span>
            <span className="mt-1 block text-base text-white/70">
              Design a customized call plan tailored around your franchise locations, operating hours and follow-up
              workflows.
            </span>
          </p>
        </div>
      </div>
    </ProcessBand>
  )
}
