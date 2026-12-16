"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/#about", "About"], ["/#experience", "Experience"], ["/#skills", "Skills"], ["/#projects", "Projects"],
  ["/#community", "Community"], ["/#mentoring", "Mentoring"], ["/blog", "Blog"], ["/#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (path.startsWith("/admin")) return null;
  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <Link href="/" className="logo" aria-label="Home"><span>DV</span>De Silva</Link>
      <nav className={`navbar${open ? " open" : ""}`} aria-label="Main">
        {links.map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            className={href === "/blog" && path.startsWith("/blog") ? "active-route" : ""}>{label}</Link>
        ))}
      </nav>
      <a href="/Deshan_De_Silva_CV.pdf" className="btn btn-sm nav-cv" download>Download CV</a>
      <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
    </header>
  );
}
