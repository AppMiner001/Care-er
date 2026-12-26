import { useCallback, useEffect, useRef } from "react";
import { Link, useHydrated } from "@tanstack/react-router";
import { useCompanyContactDialog } from "@/context/company-contact-dialog";
import { useMagnetic } from "@/hooks/use-magnetic";

function prepareForAutoplay(video: HTMLVideoElement) {
  video.autoplay = true;
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.controls = false;
  video.setAttribute("autoplay", "");
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
}

export function Hero() {
  const hydrated = useHydrated();
  const ContactAction = hydrated ? "button" : "a";
  const openCompanyContactDialog = useCompanyContactDialog();
  const magneticRef = useMagnetic<HTMLDivElement>();
  const videoRef = useRef<HTMLVideoElement>(null);

  const setVideoRef = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    if (video) prepareForAutoplay(video);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = false;

    const attempt = () => {
      if (stopped || mq.matches || document.visibilityState !== "visible" || !vid.paused) {
        return;
      }

      prepareForAutoplay(vid);
      void vid.play().catch(() => {});
    };

    if (mq.matches) {
      vid.pause();
    } else {
      attempt();
    }

    const mediaEvents: Array<keyof HTMLMediaElementEventMap> = [
      "loadedmetadata",
      "loadeddata",
      "canplay",
      "canplaythrough",
    ];
    mediaEvents.forEach((eventName) => vid.addEventListener(eventName, attempt));

    let retries = 0;
    const interval = setInterval(() => {
      if (!vid.paused || retries++ > 12) {
        clearInterval(interval);
        return;
      }
      attempt();
    }, 500);

    const onVisible = () => {
      if (document.visibilityState === "visible") attempt();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", attempt);
    window.addEventListener("focus", attempt);

    const onGesture = () => attempt();
    document.addEventListener("touchstart", onGesture, { passive: true, once: true });
    document.addEventListener("pointerdown", onGesture, { once: true });
    document.addEventListener("click", onGesture, { once: true });
    document.addEventListener("scroll", onGesture, { passive: true, once: true });

    const mqHandler = (e: MediaQueryListEvent) => {
      if (e.matches) {
        vid.pause();
      } else {
        attempt();
      }
    };
    mq.addEventListener("change", mqHandler);

    return () => {
      stopped = true;
      clearInterval(interval);
      mq.removeEventListener("change", mqHandler);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", attempt);
      window.removeEventListener("focus", attempt);
      mediaEvents.forEach((eventName) => vid.removeEventListener(eventName, attempt));
      document.removeEventListener("touchstart", onGesture);
      document.removeEventListener("pointerdown", onGesture);
      document.removeEventListener("click", onGesture);
      document.removeEventListener("scroll", onGesture);
    };
  }, []);

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between pt-20 md:pt-24 pb-0 overflow-hidden">
      {/* ── Video background ─────────────────────────────────────────────── */}
      <video
        ref={setVideoRef}
        data-hero-video
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        autoPlay
        muted
        controls={false}
        disablePictureInPicture
        loop
        playsInline
        preload="auto"
        poster="/hero-poster.svg"
        aria-hidden
      >
        {/* Mobile: 1.6 MB optimerad version — avgörande för autoplay på mobil */}
        <source src="/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        {/* Desktop: full kvalitet */}
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* ── Gradient overlays (layered for full readability) ─────────────── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        {/* Base dark veil — ensures minimum contrast everywhere */}
        <div className="absolute inset-0" style={{ background: "oklch(0.08 0.028 271 / 0.58)" }} />
        {/* Left column accent — reinforces text area */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, oklch(0.07 0.025 271 / 0.55) 0%, oklch(0.07 0.025 271 / 0.20) 45%, transparent 70%)",
          }}
        />
        {/* Top fade — header legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.07 0.025 271 / 0.45) 0%, transparent 28%)",
          }}
        />
        {/* Bottom fade — CTA area */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, oklch(0.07 0.025 271 / 0.55) 0%, transparent 35%)",
          }}
        />
      </div>

      {/* ── Subtle dot grid (very faint over video) ─────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(oklch(0.982 0.003 82 / 0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="container-care relative z-10 flex-1">
        {/* Staircase headline — white on dark video */}
        <h1
          className="text-[var(--color-background)]"
          aria-label="Vi bygger det som händer i mötet mellan människa och varumärke."
        >
          <span
            className="block animate-fade-up"
            style={{
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 7vw, 7rem)",
              lineHeight: 0.93,
              letterSpacing: "-0.042em",
              animationDelay: "120ms",
            }}
          >
            Vi bygger det som
          </span>{" "}
          <span
            className="block animate-fade-up"
            style={{
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 7vw, 7rem)",
              lineHeight: 0.93,
              letterSpacing: "-0.042em",
              animationDelay: "200ms",
            }}
          >
            händer i mötet
          </span>{" "}
          <span
            className="block animate-fade-up mt-2"
            style={{
              fontWeight: 700,
              fontSize: "clamp(1.125rem, 2.4vw, 2.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.028em",
              animationDelay: "310ms",
            }}
          >
            mellan människa och varumärke.
          </span>
        </h1>

        {/* Divider */}
        <div
          aria-hidden
          className="mt-7 md:mt-12 h-px max-w-2xl"
          style={{
            background: "oklch(0.982 0.003 82 / 0.18)",
            animation: "draw-line 900ms cubic-bezier(0.16, 1, 0.3, 1) 650ms both",
          }}
        />

        {/* Value proposition */}
        <p
          className="lead text-[var(--color-background)]/80 mt-6 md:mt-10 max-w-lg text-pretty animate-fade-up"
          style={{ animationDelay: "500ms", lineHeight: 1.65 }}
        >
          Varje kundmöte stärker eller försvagar relationen till ett varumärke. Därför utvecklar
          care-er människor, beteenden och arbetssätt som får kunder att komma tillbaka.
        </p>

        {/* Disciplines */}
        <p
          className="eyebrow text-[var(--color-background)]/32 mt-7 tracking-[0.20em] animate-fade-in"
          style={{ animationDelay: "640ms" }}
        >
          Rekrytering · Bemanning · Utbildning · Transformation
        </p>

        {/* CTAs */}
        <div
          className="mt-8 md:mt-10 flex flex-wrap items-center gap-5 md:gap-7 animate-fade-in"
          style={{ animationDelay: "750ms" }}
        >
          {/* Primary CTA — light button on dark video */}
          <div ref={magneticRef} style={{ display: "inline-flex" }}>
            <ContactAction
              {...(hydrated ? { type: "button" as const } : { href: "#sidfot" })}
              data-company-contact-trigger="hero"
              onClick={(event) => openCompanyContactDialog(event.currentTarget)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "oklch(0.982 0.003 82)",
                color: "oklch(0.13 0.04 271)",
                padding: "0.875rem 1.75rem",
                borderRadius: "9999px",
                fontSize: "0.9rem",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                willChange: "transform",
                transition:
                  "opacity 250ms ease, transform 320ms cubic-bezier(0.16,1,0.3,1), box-shadow 320ms ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.opacity = "0.92";
                el.style.transform = "translateY(-1px)";
                el.style.boxShadow = "0 8px 28px oklch(0.982 0.003 82 / 0.22)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.opacity = "1";
                el.style.transform = "";
                el.style.boxShadow = "";
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.transition = "transform 80ms ease";
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.transition = "transform 320ms cubic-bezier(0.16,1,0.3,1)";
              }}
            >
              Prata med oss
            </ContactAction>
          </div>

          {/* Secondary CTA */}
          <Link
            to="/"
            hash="tjanster"
            className="group text-[var(--color-background)] text-sm font-medium hover:bg-[var(--color-background)] hover:text-[var(--color-ink)] transition-colors duration-200 inline-flex items-center justify-center gap-2 h-[50px] w-[151px] rounded-full border border-[var(--color-background)]/65"
          >
            Se tjänster
            <span
              aria-hidden
              className="transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </Link>
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────────── */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3 animate-fade-in hidden md:flex"
        style={{ animationDelay: "1400ms" }}
        aria-hidden
      >
        <span
          className="eyebrow text-[var(--color-background)]/22"
          style={{ letterSpacing: "0.28em", fontSize: "0.58rem" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-14 relative overflow-hidden"
          style={{ background: "oklch(0.982 0.003 82 / 0.12)" }}
        >
          <div
            className="absolute top-0 left-0 w-full h-5 rounded-full"
            style={{
              background: "oklch(0.982 0.003 82 / 0.50)",
              animation: "scroll-down 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }}
          />
        </div>
      </div>

      <div className="pb-14 md:pb-28" />
    </section>
  );
}
