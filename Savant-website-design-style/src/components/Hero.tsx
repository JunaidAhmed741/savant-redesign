import { Button } from "./ui";

const words = ["We", "get", "people", "hired."];

export default function Hero() {
  return (
    <section id="top" className="panel dark relative isolate flex min-h-[34rem] items-center overflow-hidden bg-[#0700dd] text-neutral-100 lg:min-h-[44rem]" data-theme="wine-600">
      <video
        className="absolute left-0 top-0 -z-20 h-full w-full object-cover"
        src="/video/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wine-600/80 via-wine-600/30 to-transparent" />

      {/* decorative line graphic, bottom right (SLR hero__line) */}
      <svg
        className="pointer-events-none absolute bottom-0 right-0 -z-[5] hidden w-[46%] max-w-[44rem] lg:block"
        viewBox="0 0 337 148"
        fill="none"
        aria-hidden="true"
      >
        <path d="M245.65 92.35c-.2.2-.51.2-.71 0-.2-.2-.2-.51 0-.71zM337 .35 245.3 92l-.71-.71L336.3-.35z" fill="#ff6b88" fillOpacity=".7" />
        <g stroke="#ff6b88" strokeOpacity=".7">
          <path d="M0 92h245" />
          <path d="M245 92v56" />
        </g>
      </svg>

      <div className="wrapper w-full">
        <div className="max-w-[44rem] space-y-6">
          <p className="fade-in-up m-0 text-[0.9rem] font-semibold uppercase tracking-[0.2em] text-brand-200" style={{ ["--d" as string]: "100ms" }}>
            Chicago Employment Agency
          </p>
          <h1
            className="m-0 font-light leading-[1] tracking-[-0.02em]"
            style={{ fontSize: "clamp(var(--text-1400), 8vw, 8rem)" }}
            aria-label="We get people hired."
          >
            {words.map((w, i) => (
              <span className="hero-word mr-[0.22em]" key={w} aria-hidden="true">
                <span style={{ ["--d" as string]: `${250 + i * 140}ms` }} className={i === 3 ? "text-brand-200" : ""}>
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <div className="fade-in-up space-y-5" style={{ ["--d" as string]: "1000ms" }}>
            <p className="m-0 max-w-[36rem] text-[var(--text-800)] font-light leading-snug">
              Quality talent is difficult to find and even harder to retain — that’s where CDS comes in.
            </p>
            <p className="m-0 max-w-[36rem] text-[var(--text-500)]">
              Career Development Savant provides high quality, customized recruiting services that get people hired quickly.{" "}
              <strong>We get it right the first time.</strong>
            </p>
            <div className="pt-2">
              <Button href="#contact" className="w-full lg:w-auto">Submit Your Resume</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
