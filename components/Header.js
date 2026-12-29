import Link from "next/link";
import { LensSwitch } from "@/components/Lens";
import TellMe from "@/components/TellMe";
import { searchIndex } from "@/lib/search-index";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">Asad Ayyub</Link>
        <nav aria-label="Main">
          <Link href="/#highlights">Highlights</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#support">Support</Link>
          <Link href="/#ai">AI</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <LensSwitch />
        <TellMe index={searchIndex} />
      </div>
    </header>
  );
}
