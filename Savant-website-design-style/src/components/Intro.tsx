import { ArrowIcon, Reveal } from "./ui";

const items = [
  {
    title: "Employers",
    href: "#employers",
    text: "Career Development Savant can take over all or a portion of your talent acquisition process. We partner with you to devise and deliver an all-inclusive recruiting strategy.",
  },
  {
    title: "Job Seekers",
    href: "#contact",
    text: "Successfully coached hundreds of job seekers on a professional and volunteer basis for over 10 years — submit your resume and let us help you land your next role.",
  },
  {
    title: "HR Consulting",
    href: "#hr-consulting",
    text: "Short-term or permanent experienced Talent Acquisition professionals to help companies navigate growth, build company culture, and drive business outcomes.",
  },
];

export default function Intro() {
  return (
    <section className="panel pattern-5" data-theme="wine-500" id="employers">
      <div className="wrapper">
        <div className="space-y-10">
          <Reveal className="max-w-[80ch]">
            <h2 className="!text-[var(--text-1000)]">
              We partner with you to devise and deliver an all-inclusive recruiting strategy that gets people hired.
            </h2>
          </Reveal>
          <ul className="m-0 grid list-none gap-x-10 gap-y-4 p-0 lg:grid-cols-3" role="list">
            {items.map((it, i) => (
              <Reveal as="li" delay={i * 120} key={it.title} className="h-full">
                <div className="angled-box group">
                  <div className="relative z-[1] mb-2 p-4 lg:p-6">
                    <h3 className="pb-2 !text-[var(--text-800)] transition-colors group-hover:text-brand-200">
                      <a href={it.href} className="no-underline after:absolute after:inset-0 after:content-['']">
                        {it.title}
                      </a>
                    </h3>
                    <div className="mt-6 space-y-4 transition-transform duration-[400ms] ease-[cubic-bezier(.4,0,.2,1)] group-hover:-translate-y-6">
                      <p className="m-0">{it.text}</p>
                    </div>
                  </div>
                  <span
                    className="invisible absolute bottom-4 left-4 block text-brand-200 opacity-0 transition-opacity duration-[400ms] group-hover:visible group-hover:opacity-100 lg:bottom-6 lg:left-6"
                    aria-label="Learn more"
                  >
                    <ArrowIcon className="!h-auto !w-[1.5em]" />
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
