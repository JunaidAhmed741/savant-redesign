import { Reveal } from "./ui";

const bullets = [
  "Placed hundreds of job seekers in small, medium and large-sized businesses in various industries: IT, Engineering, Manufacturing, Financial Institutions & Education.",
  "Delivered full life cycle recruiting services and coached managers on interviewing best practices and candidate market data to validate quality of hire and reduce turnover.",
  "Initiated and participated in diversity outreach recruiting methods to create a more diverse pool of talented candidates.",
  "Implemented an array of sourcing/recruitment strategies including: social networks, user groups, job boards, internal referrals and self-hosted networking events.",
  "Successfully coached hundreds of job seekers on a professional and volunteer basis for over 10 years.",
  "Visiting professor teaching Human Resources, Business Strategy and Career Development for over 10 years on a graduate/undergraduate level.",
  "Designed and delivered 100+ comprehensive training programs on topics including: implementation of new software, new hire orientation, retirement planning, HR best practices, behavioral interviewing and customer service/sales training.",
  "Guest speaker on topics such as: employee branding and career search strategy best practices.",
];

export default function Partner() {
  return (
    <section className="panel" data-theme="wine-600" id="about">
      <div className="wrapper">
        <div className="grid gap-16 lg:grid-cols-[5fr_6fr] lg:items-center">
          <Reveal className="relative mx-auto w-full max-w-[28rem] lg:mx-0">
            {/* outlined offset frame echoing SLR's angled outlines */}
            <div
              className="absolute -inset-3 translate-x-3 translate-y-3 border border-brand-200/40"
              style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 6rem),calc(100% - 6rem) 100%,0 100%)" }}
              aria-hidden="true"
            />
            <div
              className="relative aspect-[4/5] overflow-hidden bg-wine-500"
              style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - min(5vw,6rem)),calc(100% - min(5vw,6rem)) 100%,0 100%)" }}
            >
              <img src="/images/side.jpg" alt="Georgia, the savant in charge at Career Development Savant" className="h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-600/40 to-transparent" />
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal className="space-y-4">
              <h2 className="text-hl !text-[var(--text-1200)] leading-tight">Why Partner with Me?</h2>
              <h4 className="!font-light text-neutral-200">As the savant in charge, I’ve:</h4>
            </Reveal>
            <Reveal delay={120}>
              <ul className="m-0 list-none space-y-3 p-0 text-[0.98rem] leading-relaxed" role="list">
                {bullets.map((b) => (
                  <li key={b} className="relative pl-6">
                    <span className="absolute left-0 top-[0.62em] block h-[7px] w-[7px] bg-brand-400" style={{ clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" }} />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
