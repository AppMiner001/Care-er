import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { useReveal } from "@/hooks/use-reveal";

const DARK_BACKGROUND = "oklch(0.075 0.03 271)";

const customerJourney = ["Beteenden", "Känslor", "Förtroende", "Lojalitet"] as const;

type TeamMember = {
  name: string;
  role: string;
  areas: string;
  email?: string;
  phone?: {
    label: string;
    href: string;
  };
};

const team: readonly TeamMember[] = [
  {
    name: "Martin Johansson",
    role: "VD · Grundare",
    areas: "Försäljning · Kvalitetssäkring · Projektledning",
    email: "martin@care-er.se",
    phone: { label: "+46 70 796 93 73", href: "tel:+46707969373" },
  },
  {
    name: "Marcus Hermansson",
    role: "Affärsutvecklare · Styrelseordförande · Grundare",
    areas: "Försäljning · Chefssparring · Transformation",
    email: "marcus@care-er.se",
    phone: { label: "+46 70 713 41 00", href: "tel:+46707134100" },
  },
  {
    name: "Maria Boström",
    role: "Rekryterings- och Bemanningschef",
    areas: "Försäljning · Rekrytering · Bemanning",
    email: "maria@care-er.se",
    phone: { label: "+46 31 373 51 00", href: "tel:+46313735100" },
  },
  {
    name: "Inger Billfors",
    role: "Koordinator",
    areas: "Kundkontakt · Kandidatkontakt · Uppföljning",
    email: "inger@care-er.se",
    phone: { label: "+46 31 373 51 00", href: "tel:+46313735100" },
  },
  {
    name: "Jesper Tham Schärlin",
    role: "Koordinator",
    areas: "Kundkontakt · Kandidatkontakt · Uppföljning",
    email: "jesper@care-er.se",
    phone: { label: "+46 31 373 51 00", href: "tel:+46313735100" },
  },
  {
    name: "Ivar Forsaeus",
    role: "Marknadsförare · Systemutvecklare",
    areas: "Marknadsföring · Systemutveckling",
    email: "ivar@care-er.se",
    phone: { label: "+46 31 373 51 00", href: "tel:+46313735100" },
  },
  {
    name: "Sigrid Lomsec",
    role: "Ekonomichef",
    areas: "Ekonomi · Administration · Kvalitetssäkring",
    email: "sigrid@care-er.se",
    phone: { label: "+46 73 500 38 32", href: "tel:+46735003832" },
  },
  {
    name: "Sofie Adolfsson",
    role: "Jurist",
    areas: "Avtalshantering · Juridik · HR",
    email: "sofie@care-er.se",
    phone: { label: "+46 31 373 51 00", href: "tel:+46313735100" },
  },
] as const;

export function AboutPage() {
  return (
    <>
      <SiteHeader forceDark />
      <main id="main-content">
        <AboutHero />
        <CustomerMeetingSection />
        <WhyCareErSection />
        <TeamSection />
      </main>
      <SiteFooter />
    </>
  );
}

function AboutHero() {
  const ref = useReveal<HTMLDivElement>(0.12);

  return (
    <section
      className="flex min-h-[100svh] items-center pb-20 pt-[8.5rem] text-[var(--color-background)] md:pb-28 md:pt-40"
      style={{ background: DARK_BACKGROUND }}
    >
      <div className="container-care">
        <div
          ref={ref}
          data-reveal
          className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 xl:gap-28"
        >
          <div>
            <p className="eyebrow text-[var(--color-background)]/55">Om care-er</p>
            <h1
              className="mt-7 max-w-[10ch] text-balance"
              style={{
                fontSize: "clamp(3rem, 7vw, 7.5rem)",
                fontWeight: 700,
                lineHeight: 0.93,
                letterSpacing: "-0.042em",
              }}
            >
              Två saker hör ihop.
            </h1>
          </div>

          <div
            className="max-w-2xl space-y-5 text-[var(--color-background)]/72 md:space-y-7"
            style={{
              fontSize: "clamp(1.05rem, 1.65vw, 1.5rem)",
              fontWeight: 300,
              lineHeight: 1.65,
            }}
          >
            <p className="text-[var(--color-background)]/92">
              Företag behöver kunder som vill komma tillbaka.
            </p>
            <p className="text-[var(--color-background)]/92">
              Människor behöver jobb som tar dem framåt.
            </p>
            <p>care-er bygger på övertygelsen att de två sakerna hör ihop.</p>
            <p>
              När människor får möjlighet att utvecklas, ta ansvar och bygga sin karriär i kundmötet
              skapas också bättre förutsättningar för det företag egentligen vill ha:
            </p>
            <p className="font-semibold text-[var(--color-background)]">
              Kunder som väljer dem igen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CustomerMeetingSection() {
  const ref = useReveal<HTMLDivElement>(0.16);

  return (
    <section className="bg-[var(--color-background)] py-20 text-[var(--color-ink)] md:py-36">
      <div className="container-care">
        <div ref={ref} data-reveal className="max-w-5xl">
          <p className="eyebrow text-[var(--color-ink)]/55">Kundmötet</p>
          <h2 className="display-xl mt-7 max-w-[13ch] text-balance">Det händer i kundmötet.</h2>
          <div
            className="mt-9 max-w-[50rem] space-y-6 text-[var(--color-ink)]/70 md:mt-14 md:space-y-7"
            style={{
              fontSize: "clamp(1.05rem, 1.55vw, 1.35rem)",
              fontWeight: 300,
              lineHeight: 1.75,
            }}
          >
            <p>
              Företag investerar i varumärken, kommunikation, produkter och kundupplevelser. Men
              till slut landar mycket av det arbetet i ett möte mellan människor.
            </p>
            <p>
              Hur människor agerar påverkar vad kunden känner. Känslan påverkar förtroendet. Och
              förtroendet påverkar om kunden vill komma tillbaka.
            </p>
          </div>

          <p
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[var(--color-ink)] md:mt-14"
            style={{ fontSize: "clamp(1.15rem, 2.15vw, 1.85rem)", fontWeight: 600 }}
          >
            {customerJourney.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-x-3">
                {index > 0 ? (
                  <span aria-hidden className="text-[var(--color-ink)]/30">
                    →
                  </span>
                ) : null}
                <span>{item}</span>
              </span>
            ))}
          </p>

          <p
            className="mt-10 max-w-[50rem] text-[var(--color-ink)]/72 md:mt-14"
            style={{
              fontSize: "clamp(1.05rem, 1.55vw, 1.35rem)",
              fontWeight: 300,
              lineHeight: 1.75,
            }}
          >
            Därför ser vi människorna i kundmötet som en strategisk del av verksamheten.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyCareErSection() {
  const ref = useReveal<HTMLDivElement>(0.18);

  return (
    <section className="bg-[var(--color-surface)] py-20 text-[var(--color-ink)] md:py-36">
      <div className="container-care">
        <div ref={ref} data-reveal>
          <p className="eyebrow text-[var(--color-ink)]/55">Varför care-er?</p>
          <h2
            className="mt-8 max-w-[16ch] text-balance"
            style={{
              fontSize: "clamp(2.6rem, 7vw, 7.75rem)",
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: "-0.043em",
            }}
          >
            Omtanke om kunden.
            <br />
            Karriär genom kundmötet.
          </h2>
          <p
            className="mt-10 text-[var(--color-ink)]/66 md:mt-14"
            style={{
              fontSize: "clamp(1.45rem, 3.1vw, 3rem)",
              fontWeight: 300,
              lineHeight: 1.25,
              letterSpacing: "-0.025em",
            }}
          >
            Care and career.
            <br />
            <strong className="font-semibold text-[var(--color-ink)]">care-er.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const headingRef = useReveal<HTMLDivElement>(0.16);

  return (
    <section className="bg-[var(--color-background)] py-20 text-[var(--color-ink)] md:py-36">
      <div className="container-care">
        <div ref={headingRef} data-reveal className="mb-14 md:mb-24">
          <p className="eyebrow text-[var(--color-ink)]/55">Människorna</p>
          <h2 className="display-xl mt-7 text-balance">Vi som bygger care-er.</h2>
        </div>

        <ul className="grid gap-x-10 md:grid-cols-2 lg:gap-x-16">
          {team.map((member, index) => (
            <TeamMemberCard key={member.name} member={member} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const ref = useReveal<HTMLLIElement>(0.14);

  return (
    <li
      ref={ref}
      data-reveal
      data-delay={index % 2 === 1 ? "100" : undefined}
      className="border-t border-[var(--color-ink)]/[0.09] py-8 md:py-10"
    >
      <article>
        <h3
          className="text-[var(--color-ink)]"
          style={{
            fontSize: "clamp(1.45rem, 2.4vw, 2.25rem)",
            fontWeight: 650,
            letterSpacing: "-0.026em",
            lineHeight: 1.12,
          }}
        >
          {member.name}
        </h3>
        <p className="mt-3 text-[var(--color-ink)]/76" style={{ fontWeight: 450 }}>
          {member.role}
        </p>
        <p className="mt-2 max-w-xl leading-relaxed text-[var(--color-ink)]/58">{member.areas}</p>
        {member.email || member.phone ? (
          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm md:text-base">
            {member.email ? (
              <a
                href={`mailto:${member.email}`}
                className="break-all text-[var(--color-ink)]/72 underline decoration-[var(--color-ink)]/20 underline-offset-4 transition-colors hover:text-[var(--color-ink)]"
              >
                {member.email}
              </a>
            ) : null}
            {member.email && member.phone ? (
              <span aria-hidden className="text-[var(--color-ink)]/30">
                ·
              </span>
            ) : null}
            {member.phone ? (
              <a
                href={member.phone.href}
                className="text-[var(--color-ink)]/72 underline decoration-[var(--color-ink)]/20 underline-offset-4 transition-colors hover:text-[var(--color-ink)]"
              >
                {member.phone.label}
              </a>
            ) : null}
          </p>
        ) : null}
      </article>
    </li>
  );
}
