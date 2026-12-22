import { useState } from "react";
import { Button, SocialIcons } from "./ui";

const links = [
  { label: "Employers", href: "#employers" },
  { label: "Who We Staff", href: "#who-we-staff" },
  { label: "Submit Resume", href: "#contact" },
  { label: "Career Coaching", href: "#coaching" },
  { label: "About Us", href: "#about" },
  { label: "Blog", href: "#blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-[11] w-full bg-wine-500 text-neutral-100" aria-label="Site header">
      <div className="border-b border-white/10 hidden lg:block">
        <div className="wrapper">
          <div className="flex items-center justify-between py-2 text-[0.82rem]">
            <a href="tel:312-858-0092" className="inline-flex items-center gap-2 no-underline transition-colors hover:text-brand-200">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
              </svg>
              Call Us Now: 312-858-0092
            </a>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/careerdevsavant/" aria-label="Facebook" className="transition-colors hover:text-brand-200">{SocialIcons.facebook}</a>
              <a href="https://twitter.com/@careerdevsavant" aria-label="Twitter" className="transition-colors hover:text-brand-200">{SocialIcons.twitter}</a>
              <a href="https://www.linkedin.com/company/careerdevsavant/" aria-label="LinkedIn" className="transition-colors hover:text-brand-200">{SocialIcons.linkedin}</a>
            </div>
          </div>
        </div>
      </div>

      <div className="wrapper py-5">
        <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <a href="#top" className="relative z-[12] block" aria-label="Career Development Savant">
            <img src="/images/logo-white.png" alt="Career Development Savant" width={377} height={160} className="h-12 w-auto lg:h-[3.25rem]" />
          </a>

          <button
            className="relative z-[12] flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </button>

          <nav
            aria-label="Primary navigation"
            className={`${open ? "grid" : "hidden"} w-full basis-full grid-cols-1 lg:flex lg:w-auto lg:basis-auto lg:items-center lg:gap-10`}
          >
            <ul className="m-0 flex list-none flex-col p-0 lg:flex-row lg:items-center lg:gap-7" role="list">
              {links.map((l) => (
                <li key={l.label} className="border-b border-white/10 lg:border-0">
                  <a href={l.href} className="nav-link block py-3 text-[1.02rem] lg:py-2" onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 lg:mt-0">
              <Button href="#contact" className="w-full lg:w-auto">Contact Us</Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
