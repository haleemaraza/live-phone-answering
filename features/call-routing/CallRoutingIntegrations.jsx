import Link from 'next/link'

const PHONE_SYSTEMS = [
  { name: 'RingCentral', detail: 'Cloud Communications', logo: 'ringcentral.svg' },
  { name: 'Microsoft Teams Phone', detail: 'Business Collaboration', logo: 'microsoft-teams.webp' },
  { name: 'Zoom Phone', detail: 'Cloud Phone System', logo: 'zoom-phone.webp' },
]

const CRM_TOOLS = [
  { name: 'HubSpot', detail: 'CRM & Customer Records', logo: 'hubspot.webp' },
  { name: 'Salesforce', detail: 'Enterprise CRM & Data', logo: 'Salesforce.com_logo.svg.webp' },
  { name: 'Zapier', detail: 'Workflow Automation', logo: 'zapier.webp' },
]

const FLOW = ['Filter every inquiry', 'Apply your handling instructions', 'Connect you or take a message']

// Sized to its contents: logo over a one-line label, the way the design has it.
const CARD =
  'relative flex h-full flex-col items-center justify-center gap-1.5 rounded-xl border border-gray-300/60 bg-white px-4 py-3.5 text-center'

function ToolCard({ tool }) {
  return (
    <li className={CARD}>
      <img
        src={tool.logo.startsWith('/') ? tool.logo : `/icons/logo/${tool.logo}`}
        alt={`${tool.name} logo`}
        width={120}
        height={28}
        loading="lazy"
        decoding="async"
        className="h-7 w-auto max-w-[70%] object-contain"
      />
      <span className="text-sm leading-snug text-gray-600">{tool.detail}</span>
    </li>
  )
}

// Three cards of equal height with two gaps put the outer card centers at
// ~15% and ~85% of the column, which is where the spine has to start and stop.
function Bracket({ side }) {
  const left = side === 'left'
  const line = 'absolute bg-[#8CA365]/70'
  const dot = 'absolute h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#8CA365]'
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 hidden h-full w-10 lg:block ${left ? '-right-10' : '-left-10'}`}
    >
      <span className={`${line} bottom-[15%] top-[15%] w-px left-1/2`}></span>
      {['top-[15%]', 'top-1/2', 'bottom-[15%]'].map((pos) => (
        <span key={pos} className={`${line} ${pos} h-px w-1/2 ${left ? 'left-0' : 'right-0'}`}></span>
      ))}
      <span className={`${line} top-1/2 h-px w-1/2 ${left ? 'right-0' : 'left-0'}`}></span>
      {['top-[15%]', 'top-1/2', 'top-[85%]'].map((pos) => (
        <span key={pos} className={`${dot} ${pos} ${left ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'}`}></span>
      ))}
    </span>
  )
}

export default function CallRoutingIntegrations() {
  return (
    <section
      className="w-full bg-[#f8f7f2] py-14 md:py-16"
      aria-labelledby="call-routing-integrations-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="icon-mask icon-share [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
              System compatibility &amp; connections
            </p>
            <h2
              id="call-routing-integrations-heading"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-[#1b4332]"
            >
              Integrate with Your{' '}
              <br />
              Existing Infrastructure
            </h2>
          </div>

          <div className="lg:border-l lg:border-gray-300/60 lg:pl-12 lg:pt-2">
            <p className="text-[1.05rem] font-bold leading-snug text-[#1a2e35]">
              Connect seamlessly to your current phone system and workflows. We design a call plan that fits your
              business.
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-gray-600">
              Together, we&rsquo;ll verify compatibility to ensure a perfect handoff for call forwarding, internal
              transfers, and message delivery.
            </p>
            <p className="mt-5 inline-flex items-center rounded-lg border border-[#8CA365]/60 px-5 py-2.5 text-lg font-bold text-[#1b4332]">
              Compatibility check is part of your setup
            </p>
          </div>
        </div>

        <p className="mt-10 flex items-center gap-4 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gray-600">
          <span className="h-px flex-grow bg-gray-300/70" aria-hidden="true"></span>
          Setup options
          <span className="h-px flex-grow bg-gray-300/70" aria-hidden="true"></span>
        </p>

        <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,16rem)_minmax(0,1fr)] lg:gap-10">
          <div className="relative">
            <Bracket side="left" />
            <p className="mb-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gray-600 lg:absolute lg:-top-7 lg:left-0 lg:mb-0">Phone system examples</p>
            <ul className="list-none space-y-4">
              {PHONE_SYSTEMS.map((tool) => (
                <ToolCard key={tool.name} tool={tool} />
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#1d4b37] px-6 py-7 text-center">
            <span
              className="icon-mask icon-headset-call [--icon-size:2.3rem] mx-auto block text-[#a8c47d]"
              aria-hidden="true"
            ></span>
            <p className="mt-3 text-[1.5rem] font-extrabold leading-tight text-white">
              Managed Live{' '}
              <br />
              Answering
            </p>
            <p className="mt-2 text-lg font-bold text-[#a8c47d]">Complete Call Routing &amp; Handover</p>

            <ul className="mt-4 list-none space-y-1.5 border-t border-white/20 pt-4">
              {FLOW.map((step) => (
                <li key={step} className="text-base text-white/80">
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <Bracket side="right" />
            <p className="mb-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gray-600 lg:absolute lg:-top-7 lg:right-0 lg:mb-0 lg:text-right">
              CRM &amp; automation examples
            </p>
            <ul className="list-none space-y-4">
              {CRM_TOOLS.map((tool) => (
                <ToolCard key={tool.name} tool={tool} />
              ))}
            </ul>
          </div>
        </div>

        {/* Keeps the tool list honest: naming a product is not a promise that a
            direct integration exists. */}
        <p className="mt-8 rounded-lg bg-[#eef0e6] px-5 py-3.5 text-center text-base text-gray-600">
          Listed systems are for compatibility illustration, not pre-confirmed integrations.
        </p>

        <div className="mt-5 flex flex-col items-start gap-5 rounded-xl bg-[#1d4b37] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="block text-[1.2rem] font-extrabold text-white">Tell us about your setup.</span>
            <span className="mt-1 block text-base text-white/70">
              Let&rsquo;s discuss your provider, transfer requirements, and connection options.
            </span>
          </p>
          <Link
            prefetch={false}
            href="/contact-us"
            className="icon-mask icon-arrow-right [--icon-size:0.95rem] inline-flex flex-shrink-0 flex-row-reverse items-center gap-3 rounded-lg bg-[#8CA365] px-7 py-3.5 text-lg font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9cb374]"
          >
            Check My Setup
          </Link>
        </div>

        <p className="mt-4 text-center text-sm text-gray-600">
          Service features may be affected by individual phone plan, permissions, and carrier charges.
        </p>
      </div>
    </section>
  )
}
