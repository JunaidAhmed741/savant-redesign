import { useEffect, useRef, useState } from "react";
import { Button, Reveal } from "./ui";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      setOffset((p - 0.5) * -60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={ref}
      className="panel dark relative overflow-hidden bg-neutral-100 !pb-0 !pt-0"
    >
      <div
        className="relative text-white"
        style={{
          background: "linear-gradient(130deg, #000000 0%, #ff0c3e 89%)",
          clipPath: "polygon(min(5vw,5rem) 0,100% 0,100% calc(100% - min(5vw,5rem)),calc(100% - min(5vw,5rem)) 100%,0 100%,0 min(5vw,5rem))",
        }}
      >
        <div className="pattern-footer absolute inset-0 opacity-60" aria-hidden="true" style={{ WebkitMaskImage: "linear-gradient(90deg, transparent, #000)", maskImage: "linear-gradient(90deg, transparent, #000)" }} />
        <div className="wrapper relative py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="space-y-6">
              <p className="m-0 text-[0.9rem] font-semibold uppercase tracking-[0.2em] text-white/80">Let’s work together</p>
              <h2 className="!text-[var(--text-1400)] leading-none">Looking for top talent?</h2>
              <p className="m-0 max-w-[32rem] text-[var(--text-500)] text-white/90">
                Speed, Flexibility, Expertise, Customized, Partnership — tell us what you need and we’ll deliver hand-picked candidates who fit your culture.
              </p>
              <Button href="#contact" type="ghost" className="w-full lg:w-auto">Contact Us</Button>
            </Reveal>
            <Reveal delay={150} className="relative mx-auto w-full max-w-[34rem] lg:ml-auto">
              <div
                className="relative aspect-[7/6] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.25)]"
                style={{ clipPath: "polygon(0 0,100% 0,100% 100%,min(5vw,6rem) 100%,0 calc(100% - min(5vw,6rem)))" }}
              >
                <img
                  src="/images/freelancer.jpg"
                  alt="Woman working on her phone and laptop"
                  loading="lazy"
                  className="absolute left-0 h-[116%] w-full object-cover"
                  style={{ top: "-8%", transform: `translateY(${offset}px)` }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
