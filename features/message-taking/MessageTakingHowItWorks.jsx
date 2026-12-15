import Link from 'next/link'
import ProcessBand from '@/components/ProcessBand'

const STEPS = [
  {
    number: '01',
    icon: 'icon-sliders',
    title: 'Tell Us How to Handle Your Calls',
    body: 'We\u2019ll discuss your business greeting, the questions receptionists should ask, your coverage hours and who should receive each message. We also review your phone forwarding settings before going live.',
  },
  {
    number: '02',
    icon: 'icon-phone-ring',
    title: 'We Answer in Your Business Name',
    body: 'When customers call, our virtual receptionists answer using your approved greeting. Callers speak with a real person instead of reaching voicemail or waiting for someone from your team to become available.',
  },
  {
    number: '03',
    icon: 'icon-doc-check',
    title: 'We Collect the Important Details',
    body: 'We ask the questions you have approved and record the caller\u2019s name, phone number, reason for calling and any additional information your team needs. Important contact details are checked with the caller.',
  },
  {
    number: '04',
    icon: 'icon-mail',
    title: 'We Send the Message to Your Team',
    body: 'Once the call ends, we send the captured information through your agreed delivery method. Your chosen contact can review the request and decide what action to take next.',
  },
]

const CONFIRMATIONS = [
  'Your approved business greeting',
  'Your preferred call coverage hours',
  'Questions receptionists should ask',
  'Message recipients and delivery methods',
]

export default function MessageTakingHowItWorks() {
  return (
    <ProcessBand
      headingId="message-taking-how-heading"
      badge="How our business message taking service works"
      heading={
        <>
          Clear Messages for All{' '}
          <br />
          of Your Incoming Calls
        </>
      }
      intro="We first learn how you want your calls handled, then our receptionists follow your instructions whenever a forwarded call reaches us."
      steps={STEPS}
    >
      {/* The pre-launch checklist, then the closing bar with its own CTA. */}
      <div className="mt-9 rounded-xl bg-[#f7f7f0] px-6 py-5">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-8">
          <div>
            <p className="text-[1.2rem] font-extrabold text-[#1b4332]">Before Your First Call</p>
            <p className="mt-1 text-base text-gray-600">Let&rsquo;s make sure everything is ready:</p>
          </div>

          <ul className="grid list-none grid-cols-1 gap-3 sm:grid-cols-2">
            {CONFIRMATIONS.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span
                  className="icon-mask icon-check [--icon-size:0.7rem] flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#8CA365] text-white"
                  aria-hidden="true"
                ></span>
                <span className="text-base text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[1.15rem] font-extrabold text-white">
          A Simple Setup for More Organized Business Calls.
        </p>
        <Link
          prefetch={false}
          href="/contact-us"
          className="icon-mask icon-arrow-right [--icon-size:0.9rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-6 py-3.5 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
        >
          Set Up My Message Taking Service
        </Link>
      </div>
    </ProcessBand>
  )
}
