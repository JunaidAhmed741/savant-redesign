import { SocialIcons } from "./ui";

const col = (title: string, items: [string, string][]) => (
  <div className="space-y-4" key={title}>
    <h3 className="!text-[1rem] font-bold">{title}</h3>
    <ul className="m-0 list-none space-y-3 p-0 text-[0.86rem]" role="list">
      {items.map(([l, h]) => (
        <li key={l}>
          <a href={h} className="no-underline transition-colors hover:text-brand-200">
            {l}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="bg-wine-600 text-neutral-100" id="contact">
      <div className="wrapper">
        <div className="flex flex-wrap gap-[clamp(3.75rem,3.44rem+1.56vw,5rem)] pt-[clamp(3.75rem,3.44rem+1.56vw,5rem)] lg:col-[wrapper-start/full-end] lg:flex-nowrap">
          <div className="flex-1 space-y-12 pb-16 lg:max-w-[48rem] lg:flex-none">
            <div>
              <a href="#top" aria-label="Career Development Savant" className="mb-5 block w-44">
                <img src="/images/logo-white.png" alt="Career Development Savant" width={377} height={160} className="h-auto w-full" />
              </a>
              <h2 className="!text-[var(--text-600)] !font-normal">We get people hired.</h2>
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-10">
              <nav className="flex flex-wrap gap-x-10 gap-y-8" aria-label="Footer">
                {col("Company", [
                  ["About Us", "#about"],
                  ["Contact Us", "#contact"],
                  ["Blog", "#blog"],
                ])}
                {col("Services", [
                  ["Employers", "#employers"],
                  ["Who We Staff", "#who-we-staff"],
                  ["Submit Your Resume", "#contact"],
                  ["Career Coaching", "#coaching"],
                ])}
              </nav>
              <div className="space-y-4">
                <h3 className="!text-[1rem] font-bold">Connect</h3>
                <ul className="m-0 list-none space-y-3 p-0 text-[0.86rem]" role="list">
                  <li>
                    <a href="tel:312-858-0092" className="no-underline transition-colors hover:text-brand-200">312-858-0092</a>
                  </li>
                  {[
                    ["Facebook", "https://www.facebook.com/careerdevsavant/", SocialIcons.facebook],
                    ["Twitter", "https://twitter.com/careerdevsavant", SocialIcons.twitter],
                    ["LinkedIn", "https://www.linkedin.com/company/careerdevsavant/", SocialIcons.linkedin],
                  ].map(([l, h, i]) => (
                    <li key={l as string}>
                      <a href={h as string} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 no-underline transition-colors hover:text-brand-200">
                        {i}
                        {l as string}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="pattern-footer relative hidden flex-1 lg:block" aria-hidden="true" />
        </div>
      </div>

      <div className="border-t border-wine-500 py-5 text-[0.86rem] text-neutral-300">
        <div className="wrapper">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="m-0">Copyright © 2020 Career Development Savant – All Rights Reserved</p>
              <p className="m-0 text-[0.78rem] opacity-80">
                This site is protected by reCAPTCHA and the Google{" "}
                <a href="https://policies.google.com/privacy" className="underline">Privacy Policy</a> and{" "}
                <a href="https://policies.google.com/terms" className="underline">Terms</a> of Service apply.
              </p>
            </div>
            <ul className="m-0 flex list-none gap-6 p-0" role="list">
              <li><a href="#contact" className="no-underline hover:text-brand-200">Contact Us</a></li>
              <li><a href="#employers" className="no-underline hover:text-brand-200">Employers</a></li>
              <li><a href="#coaching" className="no-underline hover:text-brand-200">Career Coaching</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
