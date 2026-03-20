import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Media } from "./Media";

type TrustItem = {
  icon?: ReactNode;
  label: string;
};

type MarketingHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; toHash: `#${string}` };
  trust: TrustItem[];
  background: {
    kind: "image" | "video";
    src: string;
    poster?: string;
    alt?: string;
  };
};

export function MarketingHero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  trust,
  background,
}: MarketingHeroProps) {
  function scrollTo(hash: `#${string}`) {
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      className="relative isolate min-h-[88svh] overflow-hidden bg-[color:var(--pe-navy)]"
      data-testid="section-hero"
    >
      <div className="absolute inset-0">
        {background.kind === "image" ? (
          <Media
            kind="image"
            src={background.src}
            alt={background.alt ?? ""}
            priority
            className="h-full w-full object-cover"
            sizes="100vw"
          />
        ) : (
          <Media
            kind="video"
            src={background.src}
            poster={background.poster}
            className="h-full w-full object-cover"
            autoplay
          />
        )}

        <div className="absolute inset-0 bg-[color:var(--pe-navy)]/28" />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--pe-navy)] via-[color:var(--pe-navy)]/88 to-[color:var(--pe-navy)]/38" />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--pe-navy)] via-[color:var(--pe-navy)]/18 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(13,167,231,0.10),transparent_32%),radial-gradient(circle_at_82%_68%,rgba(56,124,243,0.10),transparent_34%)]" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pt-36">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3">
            <span
              className="h-px w-10 bg-[color:var(--pe-cyan)]"
              aria-hidden="true"
            />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[color:var(--pe-cyan)]">
              {eyebrow}
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg lg:text-xl">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row">
            <Link
              to={primaryCta.to}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[color:var(--pe-orange)] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(245,117,31,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[color:var(--pe-orange-bright)] sm:text-base"
              data-testid="link-hero-primary"
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              onClick={() => scrollTo(secondaryCta.toHash)}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md border border-white/14 bg-white/7 px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/12 sm:text-base"
              data-testid="button-hero-secondary"
            >
              {secondaryCta.label}
            </button>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 lg:max-w-2xl">
            {trust.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-[2px]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/6 text-[color:var(--pe-cyan)]">
                  {item.icon}
                </div>
                <span className="text-sm font-semibold text-white/72">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}

export default MarketingHero;
