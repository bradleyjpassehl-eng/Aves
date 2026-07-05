const TITANS = [
  { name: "Prime", role: "Crown Strategy", position: "left" },
  { name: "Flux", role: "Silk Flow", position: "top" },
  { name: "Vale", role: "Refinement Atelier", position: "bottom-left" },
  { name: "Systole", role: "Expansion Pulse", position: "right" },
  { name: "Orbit", role: "Opportunity Observatory", position: "top-right" },
  { name: "Bind", role: "Integration Vault", position: "bottom-right" },
  { name: "Ri", role: "Innovation Crownforge", position: "center" }
];

export default function ConstellationMap() {
  return (
    <div className="section">
      <p className="section-subtitle">Constellation</p>
      <h2 className="section-title">The Architecture of Sovereignty</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-10">
        <div className="relative h-72 border border-aves-platinum/20 rounded-xl bg-gradient-to-br from-black via-aves-black to-black">
          <div className="absolute inset-0 opacity-50">
            <svg viewBox="0 0 200 200" className="w-full h-full text-aves-platinum/40">
              <circle cx="40" cy="100" r="2" fill="currentColor" />
              <circle cx="80" cy="40" r="2" fill="currentColor" />
              <circle cx="40" cy="160" r="2" fill="currentColor" />
              <circle cx="160" cy="100" r="2" fill="currentColor" />
              <circle cx="140" cy="40" r="2" fill="currentColor" />
              <circle cx="140" cy="160" r="2" fill="currentColor" />
              <circle cx="100" cy="100" r="3" fill="currentColor" />
              <line x1="40" y1="100" x2="80" y2="40" stroke="currentColor" strokeWidth="0.5" />
              <line x1="40" y1="100" x2="40" y2="160" stroke="currentColor" strokeWidth="0.5" />
              <line x1="80" y1="40" x2="140" y2="40" stroke="currentColor" strokeWidth="0.5" />
              <line x1="40" y1="160" x2="140" y2="160" stroke="currentColor" strokeWidth="0.5" />
              <line x1="140" y1="40" x2="160" y2="100" stroke="currentColor" strokeWidth="0.5" />
              <line x1="140" y1="160" x2="160" y2="100" stroke="currentColor" strokeWidth="0.5" />
              <line x1="100" y1="100" x2="40" y2="100" stroke="currentColor" strokeWidth="0.5" />
              <line x1="100" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-[0.7rem] tracking-[0.3em] uppercase text-aves-platinum/60">
              Titan Constellation
            </p>
          </div>
        </div>
        <div className="space-y-4">
          {TITANS.map((titan) => (
            <div
              key={titan.name}
              className="border border-aves-platinum/15 rounded-lg px-4 py-3 bg-black/40"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-aves-gold">
                {titan.name}
              </p>
              <p className="text-sm text-aves-platinum/80 mt-1">{titan.role}</p>
              <p className="text-[0.65rem] text-aves-platinum/50 mt-1">
                Position: {titan.position}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
