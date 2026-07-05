export default function Footer() {
  return (
    <footer className="border-t border-aves-platinum/10 bg-black/60">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[0.7rem] text-aves-platinum/50 tracking-[0.2em] uppercase">
          AVES · Sovereign Intelligence Estate · Clarity as Dominion
        </p>
        <p className="text-[0.7rem] text-aves-platinum/40">
          © {new Date().getFullYear()} AVES. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
