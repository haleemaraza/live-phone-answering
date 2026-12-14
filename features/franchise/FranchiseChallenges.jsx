// Section 11. Same card shell as the why-choose-us grid, on the light
// background, so the two six-card sections do not read as one block.
const CHALLENGES = [
  {
    icon: 'icon-buildings-arrow',
    title: 'A Caller Dials the Wrong Local Branch',
    body: 'When someone calls the wrong branch by mistake, we don’t just bounce them around. We check the customer’s service address against your territory list, grab the right details and point the enquiry to the branch that actually covers that spot.',
  },
  {
    icon: 'icon-moon',
    title: 'An Urgent Call Comes In After Hours or on a Weekend',
    body: 'When a customer calls after closing or over the weekend with something urgent, they shouldn’t hit a dead end. We answer live, follow your urgent-call rules and reach out to your on-call contact or log a fast callback so the lead doesn’t slip away.',
  },
  {
    icon: 'icon-phone-ring',
    title: 'A Local Promo Causes a Sudden Call Spike',
    body: 'When a local promotion brings in a rush of calls, your front desk doesn’t have to drown. We pick up the overflow in your brand name, ask the right questions and pass along clean call notes so you don’t lose busy callers.',
  },
  {
    icon: 'icon-price-tag',
    title: 'Someone Asks About Local Pricing or Specials',
    body: 'Different branches sometimes have different rates or deals, which can get confusing fast. We stick strictly to the pricing and offers approved for that specific location so callers always hear the right thing.',
  },
  {
    icon: 'icon-overlap',
    title: 'A Customer Lives Right on a Territory Border',
    body: 'When an address sits on an overlapping line and it isn’t obvious who owns the lead, we don’t guess. We flag the match and send it to your designated reviewer first so two branches don’t step on each other, or worse, leave the caller waiting.',
  },
  {
    icon: 'icon-calendar-check',
    title: 'The Local Team Is Tied Up on the Job',
    body: 'When your crew or staff is hands-on with customers and can’t get to the phone, we step in using your agreed backup plan. Depending on your setup, we can book straight into an approved calendar or take a clear message for a callback.',
  },
]

export default function FranchiseChallenges() {
  return (
    <section className="w-full bg-[#f8f7f2] py-14 md:py-16" aria-labelledby="franchise-challenges-heading">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="icon-mask icon-headset [--icon-size:1rem] inline-flex items-center gap-2 bg-[#8CA365]/10 text-[#5f7a3a] rounded-full text-sm font-semibold px-4 py-1.5">
            Everyday franchise call challenges
          </p>
          <h2
            id="franchise-challenges-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.14] tracking-tight text-[#1b4332]"
          >
            How We Handle Tricky{' '}
            <br />
            Franchise Calls Every Day
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            Here is how we step in when common franchise call problems pop up, using your brand rules and local branch
            details.
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((challenge) => (
            <li
              key={challenge.title}
              className="flex h-full flex-col rounded-xl border border-gray-300/50 bg-[#fff] p-5 sm:p-6"
            >
              <span
                className={`icon-mask ${challenge.icon} [--icon-size:1.7rem] flex h-12 w-12 items-center justify-center rounded-lg bg-[#eef2e6] text-[#1b4332]`}
                aria-hidden="true"
              ></span>

              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-[#1b4332]">{challenge.title}</h3>
              <p className="mt-2 flex-grow text-base leading-relaxed text-gray-600">{challenge.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
