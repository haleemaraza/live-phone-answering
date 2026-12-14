// Same card shell as the why-choose-us grid, but on the light background, so
// the two six-card sections do not read as one block. The numbers live in the
// title strings rather than as their own expression: React puts a comment
// marker between two adjacent expressions, which would split the heading text
// for screen readers and for anything parsing the exported HTML.
const GROWTH = [
  {
    icon: 'icon-phone-ring',
    title: '1. Never Miss Important Business Calls',
    body: 'When you’re busy with customers, meetings or daily work, answering every call isn’t always possible. Our live receptionists make sure incoming calls are answered promptly, so you don’t lose valuable leads or potential customers. We can capture caller details, understand their needs and help arrange the next step, giving you more opportunities to turn enquiries into paying customers.',
  },
  {
    icon: 'icon-calendar',
    title: '2. Turn More Inquiries Into Appointments',
    body: 'A missed call could mean a missed appointment or a lost customer. Our receptionists handle incoming enquiries, collect important information and help callers schedule appointments. This makes it easier for potential customers to take action when they’re ready. You can focus on serving existing clients while we help bring new business opportunities directly to your calendar.',
  },
  {
    icon: 'icon-smile',
    title: '3. Give Every Caller a Professional Experience',
    body: 'First impressions matter, especially when someone is contacting your business for the first time. Our trained receptionists answer calls politely, listen carefully and treat every caller with respect. Whether someone needs information, support or an appointment, they receive a helpful and professional response. This builds trust and gives customers a positive reason to choose your business.',
  },
  {
    icon: 'icon-layers',
    title: '4. Handle More Calls Without Hiring Extra Staff',
    body: 'As your business grows, incoming calls can quickly become difficult to manage. Hiring another receptionist isn’t always practical or affordable. Our live phone answering service helps manage overflow calls, so your existing team can focus on customers and daily responsibilities. You get reliable phone support without the added costs and responsibilities of hiring another full-time employee.',
  },
  {
    icon: 'icon-clock',
    title: '5. Stay Available Beyond Regular Business Hours',
    body: 'Customers don’t always call during your working hours. Some may need assistance in the evening, on weekends or during holidays. Our answering service helps your business stay accessible when your office is closed. With live call handling and timely message delivery, you can respond to important enquiries and urgent requests without having to stay beside your phone.',
  },
  {
    icon: 'icon-report',
    title: '6. Keep Customer Information Organized',
    body: 'Knowing what happened during every customer call helps your team provide better service. Our receptionists can record caller details, messages and important requests so your team has the information it needs to follow up. With organized call records and CRM integrations, you can reduce time spent sorting through messages, improve response times and keep customer communication on track.',
  },
]

export default function PropertyGrowth() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="property-growth-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-report [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Support that helps your business grow
          </p>
          <h2
            id="property-growth-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            How Our Real Estate Property {' '}
            <br />
            Answering Service Helps Businesses Grow
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Give every caller a professional response, capture more opportunities and keep your business running
            smoothly.
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GROWTH.map((item) => (
            <li
              key={item.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6"
            >
              <span
                className={`icon-mask ${item.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>

              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">
                {item.title}
              </h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
