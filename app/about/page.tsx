import {
  EditorsDesk,
  PullQuote,
  Subscribe,
  Colophon,
  Rule,
} from "@/components/magazine";
import { PULL_QUOTE } from "@/lib/magazine";

const timeline = [
  { period: "2025–2026", title: "Founding Engineer", org: "Roomy & Form — shipped solo" },
  { period: "2019–2025", title: "Product Designer", org: "B2B SaaS · Travel · AI" },
  { period: "2018", title: "Computer Science", org: "Engineering foundations" },
];

export default function About() {
  return (
    <div className="flex flex-col w-full">
      <section className="grain bg-creme">
        <div className="magazine-container py-10 md:py-14">
          <EditorsDesk>
            <p>
              I&apos;m a computer science engineer who spent six years in B2B SaaS — writing PRDs, running research, and designing systems that had to survive real business logic. Then AI changed the math. I stopped handing off mockups and started shipping the products myself.
            </p>
            <p>
              This portfolio isn&apos;t a résumé dressed up as a website. It&apos;s Issue Nº06 of a quarterly I publish whenever something ships — case studies written like feature articles, not pitch decks. Every project here I designed and built, usually solo, always with the same goal: fewer assumptions between the drawing and the deploy.
            </p>
            <p>
              I work best where UX strategy meets production code — mobile-first systems, local-first architecture, privacy as a product feature. If you need someone who can research a problem on Monday and have a working prototype by Friday, we should talk.
            </p>
          </EditorsDesk>
        </div>
      </section>

      <section className="bg-coffee text-creme">
        <div className="magazine-container py-10 md:py-12">
          <p className="font-typewriter text-[10px] uppercase tracking-[0.15em] text-golden mb-8 text-center">
            Currently
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <CurrentlyBlock
              label="Building"
              value="Roomy v2 — multi-property bedspace management with cloud sync"
            />
            <CurrentlyBlock
              label="Reading"
              value="Local-first software patterns & the Buttondown newsletter playbook"
            />
            <CurrentlyBlock
              label="Writing"
              value="Issue Nº07 — a quarterly dispatch on design engineering"
            />
          </div>
        </div>
      </section>

      <section className="grain bg-creme">
        <div className="magazine-container py-10 md:py-14">
          <Rule label="Past Issues / Past Lives" className="mb-10" />
          <ul className="space-y-6 max-w-2xl">
            {timeline.map((item) => (
              <li key={item.period} className="flex gap-6 items-baseline border-b border-clay/40 pb-6">
                <span className="font-typewriter text-[10px] uppercase tracking-[0.12em] text-peach shrink-0 w-24">
                  {item.period}
                </span>
                <div>
                  <p className="font-display text-xl font-bold text-coffee">{item.title}</p>
                  <p className="font-sans text-sm font-light text-leather mt-1">{item.org}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="/assets/Shareef_Padar_Design_Engineer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-coffee text-creme font-sans text-[10px] font-medium uppercase tracking-[0.18em] px-6 py-3 hover:bg-maroon transition-colors"
            >
              Download Résumé
            </a>
            <a
              href="mailto:shareefpadar@gmail.com"
              className="inline-block border border-coffee text-coffee font-sans text-[10px] font-medium uppercase tracking-[0.18em] px-6 py-3 hover:bg-coffee hover:text-creme transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      <PullQuote quote={PULL_QUOTE.quote} attribution={PULL_QUOTE.attribution} />
      <Subscribe />
      <Colophon />
    </div>
  );
}

function CurrentlyBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center md:text-left space-y-3">
      <p className="font-script text-2xl text-golden">currently {label.toLowerCase()}</p>
      <p className="font-sans text-sm font-light text-creme/80 leading-relaxed">{value}</p>
    </div>
  );
}
