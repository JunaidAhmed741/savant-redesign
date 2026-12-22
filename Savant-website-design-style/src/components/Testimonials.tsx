import { useEffect, useState } from "react";
import { Reveal } from "./ui";

const quotes = [
  {
    text: "Our Credit Union had the pleasure of using Career Development Savant, LLC for a number of years as our primary source of recruiting candidates. Since we weren’t large enough to have our own talent acquisition team, we needed to find a resource that we could trust would bring us qualified candidates for our positions, provide a positive experience for candidates, represent us professionally in the market and consistently adhere to human resource guidelines to prevent legal issues. We found Career Development Savant, LLC had all of these attributes that we were looking for in a 3rd party partner. Not only were we able to fill key positions with qualified and engaged candidates, the time-consuming tasks of screening candidates and conducting initial interviews was removed from our leadership team so they could focus on other responsibilities. I would strongly recommend using Career Development Savant, LLC for your recruiting needs…Georgia will personally make sure that your needs are met!",
    name: "Christine Stotland",
    role: "Vice President of Member Experience",
  },
  {
    text: "I had the pleasure of working with Georgia for career coaching sessions. Georgia is very knowledgeable about her field and insightful. She has helped me progress in my career and gave me the materials and confidence I needed to do so.",
    name: "Angela Sottile",
    role: "Career coaching client",
  },
];

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={`h-full w-full ${dir === "l" ? "rotate-180" : ""}`} aria-hidden="true">
    <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n: number) => setI((n + quotes.length) % quotes.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="panel overflow-hidden" data-theme="light" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="wrapper">
        <div className="space-y-10">
          <div className="flex flex-wrap items-center gap-4">
            <Reveal>
              <h2>What Our Clients Say</h2>
            </Reveal>
            <div className="flex items-center gap-2 text-wine-500 lg:ml-6">
              {(["l", "r"] as const).map((d) => (
                <button
                  key={d}
                  aria-label={d === "l" ? "Previous slide" : "Next slide"}
                  onClick={() => go(i + (d === "l" ? -1 : 1))}
                  className="h-14 w-14 cursor-pointer border border-wine-500/40 bg-transparent p-4 transition-colors duration-300 hover:border-brand-400 hover:bg-brand-400 hover:text-white"
                >
                  <Arrow dir={d} />
                </button>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="overflow-hidden">
              <ul
                className="m-0 flex list-none p-0 transition-transform duration-[600ms] ease-[cubic-bezier(.23,1,.32,1)]"
                style={{ transform: `translateX(-${i * 100}%)` }}
                role="list"
              >
                {quotes.map((q) => (
                  <li key={q.name} className="w-full flex-none">
                    <figure
                      className="relative m-0 border border-neutral-300 bg-white p-8 lg:p-14"
                    >
                      <svg className="mb-6 h-10 w-10 text-brand-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M7.2 17.5c-2.2 0-3.7-1.7-3.7-4 0-3.7 2.2-6.4 5.5-7.5l.6 1.3c-2 .9-3 2.3-3.1 3.8.3-.1.6-.1.9-.1 1.9 0 3.3 1.3 3.3 3 0 2-1.5 3.5-3.5 3.5zm9.4 0c-2.2 0-3.7-1.7-3.7-4 0-3.7 2.2-6.4 5.5-7.5l.6 1.3c-2 .9-3 2.3-3.1 3.8.3-.1.6-.1.9-.1 1.9 0 3.3 1.3 3.3 3 0 2-1.5 3.5-3.5 3.5z" />
                      </svg>
                      <blockquote className="m-0 text-[var(--text-500)] leading-relaxed text-ink">{q.text}</blockquote>
                      <figcaption className="mt-8 flex flex-col border-l-2 border-brand-400 pl-4">
                        <span className="font-bold">{q.name}</span>
                        <span className="text-[var(--text-300)] text-neutral-500">{q.role}</span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="flex items-center gap-2">
            {quotes.map((q, n) => (
              <button
                key={q.name}
                aria-label={`Go to slide ${n + 1}`}
                onClick={() => setI(n)}
                className={`h-2 w-2 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${n === i ? "w-6 bg-brand-400" : "bg-wine-500/30"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
