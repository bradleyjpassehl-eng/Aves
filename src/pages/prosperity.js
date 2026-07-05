import Layout from "../components/Layout";
import Section from "../components/Section";

export default function ProsperityPage() {
  return (
    <Layout>
      <Section label="Prosperity Dashboard" title="Conceptual Wealth Logic">
        <p>
          AVES does not handle money. It handles the architecture behind prosperity —
          the flows, cycles, and reintegration paths that turn clarity into value.
        </p>
        <p>
          The Prosperity Dashboard visualizes conceptual wealth: how ideas move through
          Prime, Flux, Vale, Systole, Orbit, Bind, and Ri to become durable outcomes.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-aves-platinum/80">
          <li>• Prime — Define the crown‑grade objective.</li>
          <li>• Flux — Design the flow and movement.</li>
          <li>• Vale — Refine the signal.</li>
          <li>• Systole — Expand with controlled pulses.</li>
          <li>• Orbit — Observe opportunities and align.</li>
          <li>• Bind — Integrate into systems.</li>
          <li>• Ri — Innovate and iterate.</li>
        </ul>
      </Section>
    </Layout>
  );
}
