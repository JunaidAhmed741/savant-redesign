import { ArrowIcon, Button, Reveal } from "./ui";

const services = [
  {
    tag: "Full Cycle",
    img: "/images/fullcycle.jpg",
    title: "Full Life Cycle Recruitment",
    text: "We can manage the entire recruitment process from start to finish.",
    meta: "Start to finish",
  },
  {
    tag: "Permanent",
    img: "/images/directhire.jpg",
    title: "Direct Hire Recruiting Services",
    text: "We will help you place a candidate in a full-time, permanent position versus a contract role.",
    meta: "Full-time roles",
  },
  {
    tag: "Flexible",
    img: "/images/temp.jpg",
    title: "Temporary Staffing & Temp-to-Hire",
    text: "We provide temporary or temp-to-hire solutions allowing for flexible hiring needs.",
    meta: "Flexible hiring",
  },
  {
    tag: "Consulting",
    img: "/images/hrconsult.jpg",
    title: "HR Consulting",
    text: "We provide short-term or permanent experienced Talent Acquisition professionals to help companies navigate growth and partner with your team to help grow, build company culture, and drive business outcomes.",
    meta: "Talent acquisition",
  },
];

export default function Services() {
  return (
    <section className="panel pattern-1 overflow-hidden" data-theme="light" id="who-we-staff">
      <div className="wrapper">
        <div className="space-y-10">
          <Reveal className="max-w-[60rem] space-y-4">
            <h2>A Flexible, Customized Approach to Hiring</h2>
            <p className="m-0 max-w-[52rem] text-[var(--text-500)] text-neutral-500">
              Career Development Savant can take over all or a portion of your talent acquisition process. We take the time to conduct needs assessments and job analyses to ensure our hand-picked candidates naturally fit with your company’s culture and needs. Our customized staffing approach allows you to stay one step ahead of the competition by co-creating a happy, productive work environment.
            </p>
          </Reveal>

          <ul className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-2 xl:grid-cols-4" role="list">
            {services.map((s, i) => (
              <Reveal as="li" delay={i * 100} key={s.title} className="-ml-px -mt-px">
                <article className="card group">
                  <div className="card__cover">
                    <img src={s.img} alt={s.title} loading="lazy" />
                    <div className="card__shade" />
                    <span className="card__tag">{s.tag}</span>
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-4 p-4">
                    <p className="m-0 text-[var(--text-300)] text-neutral-500">{s.meta}</p>
                    <h3 className="!font-bold !text-[var(--text-600)] leading-snug">{s.title}</h3>
                    <p className="m-0 text-[var(--text-400)] text-neutral-500">{s.text}</p>
                    <hr className="mt-auto w-full border-0 border-t border-neutral-400" />
                    <a
                      href="#contact"
                      className="button w-full after:absolute after:inset-0 after:content-['']"
                      data-type="secondary"
                    >
                      Learn more <ArrowIcon />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal>
            <Button href="#contact" className="w-full lg:w-auto">Hire with Savant</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
