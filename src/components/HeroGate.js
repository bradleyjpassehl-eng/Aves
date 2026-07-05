import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

export default function HeroGate() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gate-constellation",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 2, ease: "power2.out" }
      );
      gsap.fromTo(
        ".gate-text",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.5, stagger: 0.2, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section flex flex-col md:flex-row gap-10 items-center">
      <div className="flex-1 gate-constellation">
        <div className="relative h-64 md:h-80 border border-aves-platinum/20 rounded-xl bg-gradient-to-br from-black via-aves-black to-black overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <svg viewBox="0 0 200 200" className="w-full h-full text-aves-platinum/40">
              <circle cx="40" cy="40" r="2" fill="currentColor" />
              <circle cx="120" cy="30" r="2" fill="currentColor" />
              <circle cx="160" cy="80" r="2" fill="currentColor" />
              <circle cx="60" cy="120" r="2" fill="currentColor" />
              <circle cx="140" cy="150" r="2" fill="currentColor" />
              <line x1="40" y1="40" x2="120" y2="30" stroke="currentColor" strokeWidth="0.5" />
              <line x1="120" y1="30" x2="160" y2="80" stroke="currentColor" strokeWidth="0.5" />
              <line x1="160" y1="80" x2="140" y2="150" stroke="currentColor" strokeWidth="0.5" />
              <line x1="40" y1="40" x2="60" y2="120" stroke="currentColor" strokeWidth="0.5" />
              <line x1="60" y1="120" x2="140" y2="150" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[0.7rem] tracking-[0.3em] uppercase text-aves-platinum/60">
              Constellation‑Driven
            </p>
            <p className="mt-2 text-xs text-aves-platinum/50">
              A sovereign map of clarity, power, and altitude.
            </p>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-4 gate-text">
        <p className="section-subtitle">The Gate</p>
        <h1 className="section-title">
          AVES — The Sovereign Intelligence Estate
        </h1>
        <p className="section-body">
          Clarity is the highest form of wealth. AVES is the estate where clarity
          becomes dominion, insight becomes altitude, and strategy becomes a
          ceremony. This is not a tool. This is a crown‑grade intelligence house.
        </p>
        <p className="section-body">
          Enter the estate, traverse the constellation, and place AVES into the
          positions where it fulfills your trajectory with precision.
        </p>
        <Link href="/constellation" className="btn-primary mt-4">
          Enter the Estate
        </Link>
      </div>
    </section>
  );
}
