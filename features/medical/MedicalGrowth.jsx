// Section 11. Same card shell as the why-choose-us grid, on the light
// background, so the two six-card sections do not read as one block.
const BENEFITS = [
  {
    icon: 'icon-user-plus',
    title: 'Fewer Missed Patient Enquiries',
    body: 'When your reception team is busy, even a short delay can affect someone’s decision to contact your practice again. Live receptionists capture new patient enquiries, collect callback details and pass the information to your team for follow-up.',
  },
  {
    icon: 'icon-headset',
    title: 'Less Pressure on Your Front Desk',
    body: 'Your receptionists already have a lot to manage. Extra phone support helps reduce the number of interruptions they need to manage. Your in-house team can spend more time on important things while we handle incoming calls.',
  },
  {
    icon: 'icon-doc-reply',
    title: 'Better Organisation of Patient Messages',
    body: 'Unclear messages can create extra work for your staff. Our receptionists follow your agreed intake questions and record the details your team needs. This creates a more consistent process and makes it easier for staff to understand and respond to each enquiry.',
  },
  {
    icon: 'icon-moon',
    title: 'Support Beyond Regular Office Hours',
    body: 'Patients do not always call during normal business hours. Extended answering support gives callers a way to reach your practice after-hours and on weekends. Our receptionists follow your approved after-hours instructions and direct messages to the appropriate contact.',
  },
  {
    icon: 'icon-smile',
    title: 'A More Consistent Patient Experience',
    body: 'Patients should receive a helpful response whether they call in the morning, during a busy afternoon or after your office closes. Agreed greetings, approved information and clear call-handling procedures help keep communication consistent.',
  },
  {
    icon: 'icon-layers',
    title: 'Flexible Support as Your Practice Grows',
    body: 'As your practice grows, your call volume and administrative needs may change. A medical answering service can provide additional phone support as these needs develop. You can review your call plan and discuss the level of coverage required.',
  },
]

export default function MedicalGrowth() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="medical-growth-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-smile [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Why practices add answering support
          </p>
          <h2
            id="medical-growth-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            The Benefits of a Reliable{' '}
            <br />
            Medical Answering Service
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            A dedicated medical answering service gives your practice additional support without requiring every call
            to be handled by your in-house team.
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <li
              key={benefit.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6"
            >
              <span
                className={`icon-mask ${benefit.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>

              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{benefit.title}</h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
