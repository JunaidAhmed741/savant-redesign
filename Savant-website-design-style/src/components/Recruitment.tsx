import { useState } from "react";
import { Button, Chevron, Reveal } from "./ui";

type Tile =
  | { kind: "stat"; value: string; label: string }
  | { kind: "image"; src: string; alt: string }
  | { kind: "text"; title: string; body: string };

const tabs: { id: string; label: string; tiles: Tile[] }[] = [
  {
    id: "speed",
    label: "Speed & Flexibility",
    tiles: [
      { kind: "stat", value: "100+", label: "Training programs designed & delivered" },
      { kind: "image", src: "/images/temp.jpg", alt: "Professional in formal clothes with eyeglasses" },
      {
        kind: "text",
        title: "Speed",
        body: "Quality talent is difficult to find and even harder to retain. We deliver customized recruiting services that get people hired quickly — and we get it right the first time.",
      },
      { kind: "stat", value: "1st", label: "Time right, every time" },
    ],
  },
  {
    id: "expertise",
    label: "Expertise & Customized",
    tiles: [
      { kind: "stat", value: "10+", label: "Years teaching HR & Career Development" },
      {
        kind: "text",
        title: "Expertise",
        body: "We take the time to partner with your team to conduct needs assessments and job analysis to ensure we determine the essential knowledge, skills, and abilities that work with your organization’s culture and needs.",
      },
      { kind: "image", src: "/images/hrconsult.jpg", alt: "Elegant man in suit showing two partners" },
      { kind: "stat", value: "Hundreds", label: "Of job seekers placed" },
    ],
  },
  {
    id: "partnership",
    label: "Partnership",
    tiles: [
      { kind: "stat", value: "5", label: "Pillars: Speed, Flexibility, Expertise, Customized, Partnership" },
      {
        kind: "text",
        title: "Partnership",
        body: "Career Development Savant can take over all or a portion of your talent acquisition process, partnering with your team every step of the way to co-create a happy, productive work environment.",
      },
      { kind: "image", src: "/images/fullcycle.jpg", alt: "Developer working at a computer" },
      { kind: "stat", value: "10+", label: "Years coaching job seekers" },
    ],
  },
];

export default function Recruitment() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section className="panel dark overflow-hidden" data-theme="wine-500" id="coaching">
      {/* decorative line graphic */}
      <span className="pointer-events-none absolute left-0 top-0 -z-[1] hidden w-[24rem] lg:block" aria-hidden="true">
        <svg viewBox="0 0 337 148" fill="none" className="block h-auto w-full">
          <path d="M91.65 55.65c.2-.2.51-.2.71 0 .2.2.2.51 0 .71zM.65 146.65 91.65 55.65l.71.71L1.36 147.36z" fill="#ff6b88" fillOpacity=".5" />
          <g stroke="#ff6b88" strokeOpacity=".5">
            <path d="M337 56H111" />
            <path d="M92 56V0" />
          </g>
        </svg>
      </span>

      <div className="wrapper">
        <div className="space-y-4">
          <Reveal className="mt-10 max-w-[60ch] space-y-4">
            <h2>Recruitment Services</h2>
            <p className="m-0">
              Career Development Savant can take over all or a portion of your talent acquisition process. We will take the time to partner with your team to conduct needs assessments and job analysis to ensure we determine the essential knowledge, skills, and abilities that work with your organization’s culture and needs.
            </p>
            <Button href="#contact" className="w-full lg:w-auto">Contact Us</Button>
          </Reveal>

          <Reveal className="mt-10">
            <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-20">
              <div className="w-full lg:max-w-[25rem]">
                <ul className="m-0 flex list-none flex-col p-0 text-[var(--text-500)]" role="tablist" aria-label="Choose tab">
                  {tabs.map((t) => (
                    <li key={t.id} role="presentation">
                      <button
                        role="tab"
                        aria-selected={active === t.id}
                        className="tab-link"
                        onClick={() => setActive(t.id)}
                      >
                        <Chevron />
                        {t.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex max-w-[70rem] flex-1">
                <ul key={active} className="stat-grid m-0 w-full list-none p-0 [animation:fadeUp_.6s_cubic-bezier(.23,1,.32,1)]" role="list">
                  {current.tiles.map((t, i) => {
                    if (t.kind === "stat")
                      return (
                        <li key={i} className="stat p-6 lg:px-5 lg:py-10">
                          <div className="stat">
                            <h3 className="!text-[var(--text-1300)] leading-none">{t.value}</h3>
                            <p className="m-0 mt-3">{t.label}</p>
                          </div>
                        </li>
                      );
                    if (t.kind === "image")
                      return (
                        <li key={i} data-size="large" className="relative hidden min-h-[14rem] lg:block">
                          <img src={t.src} alt={t.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                          <div className="absolute inset-0 bg-wine-600/20" />
                        </li>
                      );
                    return (
                      <li key={i} data-size="large" className="p-6 lg:px-5 lg:py-10">
                        <h3 className="mb-3">{t.title}</h3>
                        <p className="m-0">{t.body}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
