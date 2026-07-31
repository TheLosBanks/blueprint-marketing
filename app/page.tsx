import { brand } from "@/lib/brand";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

const wrap = "mx-auto w-[min(1180px,calc(100%-32px))]";
const h2 =
  "font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.02em]";

export default function Home() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section id="home" className="relative">
        {/* Decorative layers clipped here so headline text can never be cut. */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="aurora left-[-8%] top-[-6%] h-[420px] w-[420px] bg-accent/60" />
          <div className="aurora right-[-6%] top-[10%] h-[360px] w-[360px] bg-accent2/40" style={{ animationDelay: "-6s" }} />
          <div className="blueprint-grid absolute inset-0" />
        </div>
        <div className={`${wrap} relative grid items-center gap-10 py-20 lg:grid-cols-[1.18fr_0.82fr] lg:py-28`}>
          <Reveal>
            <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
              {brand.hero.eyebrow}
            </span>
            <h1 className="mt-6 font-display text-[clamp(2.3rem,5vw,5.2rem)] font-semibold leading-[1.05] tracking-[-0.015em] [overflow-wrap:break-word] [hyphens:none] pr-2">
              {brand.hero.headlineLead}{" "}
              <span className="gradient-text">{brand.hero.headline}</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.13rem] text-muted">{brand.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-br from-accent to-[#9f86ff] px-6 py-3.5 font-semibold text-white shadow-[0_18px_44px_rgba(124,92,255,0.4)] transition-transform hover:-translate-y-0.5"
              >
                {brand.hero.primaryCta}
              </a>
              <a
                href="#method"
                className="rounded-full border border-line bg-white/[0.04] px-6 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                {brand.hero.secondaryCta}
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="grad-border p-7 shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
              <div className="font-mono-label text-accent2">What is Blueprint Marketing</div>
              <p className="mt-4 font-display text-[1.42rem] font-medium leading-snug">
                {brand.methodIntro}
              </p>
              <div className="mt-6 grid gap-3">
                {brand.beliefs.slice(0, 2).map((b) => (
                  <div key={b} className="rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-[0.97rem] text-muted">
                    {b}
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>

        {/* PROOF BAND */}
        <div className={`${wrap} relative pb-14`}>
          <Reveal>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-line bg-line/60 md:grid-cols-4">
              {brand.stats.map((s) => (
                <div key={s.label} className="bg-[#0c1124] px-6 py-6">
                  <div className="font-display text-[2.1rem] font-semibold leading-none tracking-tight">{s.value}</div>
                  <div className="mt-2 text-sm text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* METHOD */}
      <section id="method" className="py-20">
        <div className={wrap}>
          <Reveal>
            <div className="grid items-end gap-5 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="font-mono-label text-accent2">The Method</div>
                <h2 className={`${h2} mt-3`}>The Blueprint Method</h2>
              </div>
              <p className="text-muted">
                Marketing that works isn't louder, it's aligned. The Blueprint moves you through four
                stages so every effort builds on the last.
              </p>
            </div>
          </Reveal>
          <div className="relative mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* connecting line on desktop */}
            <div className="pointer-events-none absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-accent/40 via-accent2/30 to-transparent lg:block" />
            {brand.blueprintSteps.map((s, i) => (
              <Reveal key={s.num} delay={i * 90}>
                <div className="grad-border h-full p-6">
                  <div className="grid h-9 w-9 place-items-center rounded-full border border-line bg-[#0c1124] font-mono-label text-accent2">
                    {s.num}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20">
        <div className={wrap}>
          <Reveal>
            <div className="grid items-end gap-5 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="font-mono-label text-accent2">What I Do</div>
                <h2 className={`${h2} mt-3`}>Services</h2>
              </div>
              <p className="text-muted">
                Strategic solutions to grow your business with purpose and clarity. Take one piece,
                or the whole Blueprint.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {brand.services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 90}>
                <article className="grad-border h-full p-6">
                  <span className="font-mono-label text-[#cdc4ff]">{s.tag}</span>
                  <h3 className="mt-4 font-display text-[1.3rem] font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-16">
        <div className={wrap}>
          <Reveal>
            <figure className="grad-border px-7 py-12 text-center sm:px-16">
              <div className="font-mono-label text-accent2">Client</div>
              <blockquote className="mx-auto mt-5 max-w-3xl font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium italic leading-snug">
                “{brand.testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-muted">
                <span className="font-semibold text-white">{brand.testimonial.name}</span>
                {"  ·  "}
                {brand.testimonial.detail}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <div>
                <div className="font-mono-label text-accent2">About</div>
                <h2 className={`${h2} mt-3`}>Meet Kristin</h2>
                <div className="mt-6 space-y-4 rounded-[24px] border border-line bg-white/[0.04] p-7 text-muted">
                  {brand.about.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                  <div className="flex items-center gap-3 pt-2">
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 font-display font-semibold text-white">
                      KL
                    </div>
                    <div>
                      <div className="font-display font-semibold text-white">{brand.founder}</div>
                      <div className="text-sm">{brand.founderTitle} · {brand.experience}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="grad-border h-full p-7">
                <h3 className="font-display text-2xl font-semibold">What I Believe</h3>
                <ul className="mt-6 space-y-5">
                  {brand.beliefs.map((b, i) => (
                    <li key={b} className="flex gap-4 text-muted">
                      <span className="font-mono-label mt-0.5 text-accent2">0{i + 1}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GUIDES */}
      <section id="guides" className="py-20">
        <div className={wrap}>
          <Reveal>
            <div className="grid items-end gap-5 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="font-mono-label text-accent2">Free Resources</div>
                <h2 className={`${h2} mt-3`}>Guides</h2>
              </div>
              <p className="text-muted">
                Practical resources to start aligning your marketing today. More on the way.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {brand.guides.map((g, i) => (
              <Reveal key={g.title} delay={i * 90}>
                <a href="#contact" className="grad-border block h-full p-6">
                  <div className="font-mono-label text-accent2">Guide</div>
                  <h3 className="mt-3 font-display text-[1.2rem] font-semibold">{g.title}</h3>
                  <p className="mt-2 text-muted">{g.body}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-[#cdc4ff]">Request it →</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20">
        <div className={wrap}>
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-line p-8 shadow-[0_24px_70px_rgba(0,0,0,0.4)] sm:p-10">
              <div className="aurora left-[10%] top-[-30%] h-[300px] w-[300px] bg-accent/40" />
              <div className="aurora right-[6%] bottom-[-40%] h-[260px] w-[260px] bg-accent2/30" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr]">
                <div>
                  <div className="font-mono-label text-accent2">Get Started</div>
                  <h2 className={`${h2} mt-3`}>Ready to build your blueprint?</h2>
                  <p className="mt-5 max-w-md text-[1.1rem] text-muted">
                    Whether you need brand clarity or a full strategy, let's map the right next move
                    for your business.
                  </p>
                  <p className="mt-6 text-sm text-muted">
                    Prefer email?{" "}
                    <a className="font-semibold text-white underline" href={`mailto:${brand.email}`}>
                      {brand.email}
                    </a>
                  </p>
                </div>
                <div className="rounded-[24px] border border-line bg-[rgba(9,13,26,0.6)] p-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
