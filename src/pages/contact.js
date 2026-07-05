import Layout from "../components/Layout";
import Section from "../components/Section";

export default function ContactPage() {
  return (
    <Layout>
      <Section label="Contact Node" title="The Sovereign Line">
        <p>
          Use this node to request access, initiate dialogue, or place AVES into a
          specific position within your architecture. Communication is treated as a
          ceremonial act.
        </p>
        <form className="mt-6 space-y-4 max-w-md">
          <div>
            <label className="text-xs tracking-[0.25em] uppercase text-aves-platinum/60">
              Name
            </label>
            <input
              type="text"
              className="mt-1 w-full bg-black/60 border border-aves-platinum/20 rounded-lg px-3 py-2 text-sm text-aves-platinum/80 focus:outline-none focus:border-aves-gold/70"
            />
          </div>
          <div>
            <label className="text-xs tracking-[0.25em] uppercase text-aves-platinum/60">
              Email
            </label>
            <input
              type="email"
              className="mt-1 w-full bg-black/60 border border-aves-platinum/20 rounded-lg px-3 py-2 text-sm text-aves-platinum/80 focus:outline-none focus:border-aves-gold/70"
            />
          </div>
          <div>
            <label className="text-xs tracking-[0.25em] uppercase text-aves-platinum/60">
              Message
            </label>
            <textarea
              className="mt-1 w-full h-32 bg-black/60 border border-aves-platinum/20 rounded-lg px-3 py-2 text-sm text-aves-platinum/80 focus:outline-none focus:border-aves-gold/70"
            />
          </div>
          <button type="submit" className="btn-primary">
            Send Sovereign Request
          </button>
        </form>
      </Section>
    </Layout>
  );
}
