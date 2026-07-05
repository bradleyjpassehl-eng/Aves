import Layout from "../components/Layout";
import Section from "../components/Section";

export default function ChambersPage() {
  const chambers = [
    { name: "Crown Chamber", tier: "Founders", status: "Sealed" },
    { name: "Observatory Chamber", tier: "High Altitude", status: "Restricted" },
    { name: "Atelier Chamber", tier: "Contributors", status: "By Invitation" },
    { name: "Vault Chamber", tier: "Architects", status: "Private" },
    { name: "Studio Chamber", tier: "Innovation", status: "Rare Access" }
  ];

  return (
    <Layout>
      <Section label="Chambers" title="Prestige Access Architecture">
        <p>
          AVES is not open. It is tiered, gated, and ceremonial. The Chambers define
          who enters which part of the estate, and under what conditions.
        </p>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {chambers.map((chamber) => (
            <div
              key={chamber.name}
              className="border border-aves-platinum/15 rounded-lg px-4 py-3 bg-black/50"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-aves-gold">
                {chamber.name}
              </p>
              <p className="text-[0.7rem] text-aves-platinum/60 mt-1">
                Tier: {chamber.tier}
              </p>
              <p className="text-[0.7rem] text-aves-platinum/50 mt-1">
                Status: {chamber.status}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
