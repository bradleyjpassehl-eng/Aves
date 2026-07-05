import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-aves-platinum/10 bg-black/40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full border border-aves-gold flex items-center justify-center">
            <span className="text-[0.6rem] tracking-[0.3em] text-aves-gold">
              AV
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs tracking-[0.3em] uppercase text-aves-platinum/70">
              AVES
            </span>
            <span className="text-[0.6rem] text-aves-platinum/50">
              Sovereign Intelligence Estate
            </span>
          </div>
        </div>
        <nav className="flex gap-4 md:gap-6">
          <Link href="/" className="nav-link">
            Gate
          </Link>
          <Link href="/constellation" className="nav-link">
            Constellation
          </Link>
          <Link href="/about" className="nav-link">
            House
          </Link>
          <Link href="/story-engine" className="nav-link">
            Story Engine
          </Link>
          <Link href="/prosperity" className="nav-link">
            Prosperity
          </Link>
          <Link href="/archive" className="nav-link">
            Archive
          </Link>
          <Link href="/chambers" className="nav-link">
            Chambers
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
