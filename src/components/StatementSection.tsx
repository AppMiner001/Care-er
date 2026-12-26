import { useReveal } from "@/hooks/use-reveal";

export function StatementSection() {
  const sectionRef = useReveal<HTMLElement>(0.2);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center"
      style={{ background: "oklch(0.075 0.030 271)" }}
    >
      {/* Orbs */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 75% 55%, oklch(0.18 0.065 271 / 0.65) 0%, transparent 70%)",
            animation: "ambient-breathe 9s ease-in-out infinite",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 10% 85%, oklch(0.14 0.04 271 / 0.50) 0%, transparent 65%)",
            animation: "ambient-breathe 13s ease-in-out infinite reverse",
          }}
        />
      </div>

      <div className="container-care relative z-10 py-20 md:py-32 text-center">
        {/* Line 1 — wipes from left */}
        <p
          className="statement-line text-[var(--color-background)]/42 leading-[0.91] tracking-[-0.042em]"
          style={{
            fontSize: "clamp(2rem, 7.5vw, 8.5rem)",
            fontWeight: 300,
            animationDelay: "150ms",
          }}
        >
          I möten ni aldrig ser
        </p>

        {/* Line 2 — wipes 480ms after line 1 */}
        <p
          className="statement-line mt-3 md:mt-5 text-[var(--color-background)] leading-[0.91] tracking-[-0.042em]"
          style={{
            fontSize: "clamp(2rem, 7.5vw, 8.5rem)",
            fontWeight: 700,
            animationDelay: "630ms",
          }}
        >
          avgörs allt.
        </p>
      </div>
    </section>
  );
}
