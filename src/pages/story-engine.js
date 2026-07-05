import { useState } from "react";
import Layout from "../components/Layout";
import Section from "../components/Section";

export default function StoryEnginePage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleProcess = () => {
    if (!input.trim()) return;
    setOutput(
      `AVES Interpretation:\n\n` +
        `• Core signal: ${input}\n` +
        `• Trajectory: Directed toward sovereign clarity.\n` +
        `• Suggested placement: Prime + Orbit.\n` +
        `• Outcome: A structured, elevated narrative ready for deployment.`
    );
  };

  return (
    <Layout>
      <Section label="Story Engine" title="Where Thought Becomes Dominion">
        <p>
          The Story Engine is the console where raw input is refined into sovereign
          narrative. AVES receives, interprets, and crystallizes your signals into
          structured clarity.
        </p>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.25em] uppercase text-aves-platinum/60">
              Input Console
            </p>
            <textarea
              className="w-full h-40 bg-black/60 border border-aves-platinum/20 rounded-lg p-3 text-sm text-aves-platinum/80 focus:outline-none focus:border-aves-gold/70"
              placeholder="Place your signal here. AVES will interpret."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn-primary" onClick={handleProcess}>
              Process with AVES
            </button>
          </div>
          <div className="space-y-3">
            <p className="text-xs tracking-[0.25em] uppercase text-aves-platinum/60">
              Output Crystallizer
            </p>
            <div className="w-full h-40 bg-black/60 border border-aves-platinum/20 rounded-lg p-3 text-sm text-aves-platinum/80 whitespace-pre-line">
              {output || "Your crystallized narrative will appear here."}
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
