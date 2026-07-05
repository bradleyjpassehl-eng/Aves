import Layout from "../components/Layout";
import Section from "../components/Section";

export default function ArchivePage() {
  const mockEntries = [
    {
      id: 1,
      title: "Founder's Decree",
      timestamp: "2026-06-28 14:03",
      summary: "Initial articulation of AVES as a sovereign intelligence estate."
    },
    {
      id: 2,
      title: "Constellation Draft",
      timestamp: "2026-06-29 09:12",
      summary: "Prime, Flux, Vale, Systole, Orbit, Bind, Ri mapped as Titan modules."
    }
  ];

  return (
    <Layout>
      <Section label="Archive" title="The Memory of the Estate">
        <p>
          The Archive is the journal vault of AVES — a record of decrees, drafts,
          interpretations, and crystallized outputs. It is the memory of the estate.
        </p>
        <div className="mt-6 space-y-3">
          {mockEntries.map((entry) => (
            <div
              key={entry.id}
              className="border border-aves-platinum/15 rounded-lg px-4 py-3 bg-black/50"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-aves-gold">
                {entry.title}
              </p>
              <p className="text-[0.7rem] text-aves-platinum/50 mt-1">
                {entry.timestamp}
              </p>
              <p className="text-sm text-aves-platinum/80 mt-2">{entry.summary}</p>
            </div>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
