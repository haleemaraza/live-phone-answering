// Section 11. Same card shell as the why-choose-us grid, on the light
// background, so the two six-card sections do not read as one block. Each
// title is one string rather than two adjacent expressions: React puts a
// comment marker between two expressions, which would split the heading text
// for screen readers and for anything parsing the exported HTML.
const COMPARISONS = [
  {
    icon: 'icon-headset',
    title: 'Speaking to a Real Person vs. Leaving a Recording',
    body: 'With voicemail, callers speak after hearing a recorded greeting. With a message taking service, they speak directly to a friendly receptionist who listens, responds and records their request.',
  },
  {
    icon: 'icon-chats',
    title: 'Clear Answers vs. One-Way Communication',
    body: 'Voicemail cannot answer questions or ask callers for missing information. A live receptionist can ask relevant follow-up questions, clarify the reason for calling and make sure important details are captured.',
  },
  {
    icon: 'icon-clipboard-check',
    title: 'Complete Details vs. Missed Information',
    body: 'Callers may forget to mention important information in a voicemail. Receptionists follow your approved questions to collect names, contact numbers, enquiry details and other information your team needs.',
  },
  {
    icon: 'icon-smile',
    title: 'A Professional Experience vs. Automated Greetings',
    body: 'Some customers find voicemail impersonal, especially when contacting a business for the first time. A real receptionist creates a more welcoming experience by answering politely and making callers feel heard.',
  },
  {
    icon: 'icon-mail',
    title: 'Organized Messages vs. Listening to Recordings',
    body: 'Checking multiple voicemail recordings can take time, especially during busy periods. A message taking service sends clear written messages to your chosen contacts, making it easier to review enquiries and plan callbacks.',
  },
  {
    icon: 'icon-split-arrows',
    title: 'Better Call Handling vs. Basic Message Collection',
    body: 'Voicemail simply records what callers say. A professional receptionist follows your business instructions, directs messages to the right department and captures the information your team needs to decide what happens next.',
  },
]

export default function MessageVsVoicemail() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="message-vs-voicemail-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-phone-chat [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Message taking vs. voicemail
          </p>
          <h2
            id="message-vs-voicemail-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            Message Taking vs. Voicemail:{' '}
            <br />
            What&rsquo;s the Difference?
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            A professional message taking service makes communication easier by answering calls, asking relevant
            questions and collecting important details.
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPARISONS.map((comparison) => (
            <li
              key={comparison.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6"
            >
              <span
                className={`icon-mask ${comparison.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>

              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{comparison.title}</h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{comparison.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
