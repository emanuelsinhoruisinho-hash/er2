/**
 * Navbar Component — Cosmos Explorer
 * Fixed navigation with scroll-aware transparency
 * Colors: deep space bg on scroll, transparent on hero
 */
import { useState, useEffect } from "react";
import { Menu, X, Telescope } from "lucide-react";

const navLinks = [
  { label: "Sistema Solar", href: "#sistema-solar" },
  { label: "Nebulosas", href: "#nebulosas" },
  { label: "Galaxias", href: "#galaxias" },
  { label: "Datos Cósmicos", href: "#datos" },
  { label: "Artículos", href: "#articulos" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "oklch(0.06 0.015 265 / 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.75 0.18 195 / 0.15)" : "none",
      }}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <div
              className="relative w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
              style={{
                background: "oklch(0.75 0.18 195 / 0.15)",
                border: "1px solid oklch(0.75 0.18 195 / 0.5)",
                boxShadow: "0 0 16px oklch(0.75 0.18 195 / 0.3)",
              }}
            >
              <img
                src="/manus-storage/cosmos-logo_debd28d4.png"
                alt="Cosmos Explorer"
                className="w-6 h-6 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="oklch(0.75 0.18 195)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>';
                }}
              />
            </div>
            <div>
              <span
                className="font-display font-bold text-lg leading-none block"
                style={{ color: "oklch(0.92 0.01 265)" }}
              >
                Cosmos
              </span>
              <span
                className="font-mono-space text-xs leading-none tracking-widest"
                style={{ color: "oklch(0.75 0.18 195)" }}
              >
                EXPLORER
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-display text-sm font-medium transition-all duration-200 hover:scale-105"
                style={{ color: "oklch(0.75 0.04 265)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.18 195)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.75 0.04 265)")}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick("#newsletter")}
              className="flex items-center gap-2 px-4 py-2 rounded-full font-display text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "oklch(0.75 0.18 195)",
                color: "oklch(0.06 0.015 265)",
                boxShadow: "0 0 20px oklch(0.75 0.18 195 / 0.4)",
              }}
            >
              <Telescope size={14} />
              Explorar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: "oklch(0.92 0.01 265)" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden border-t"
          style={{
            background: "oklch(0.06 0.015 265 / 0.98)",
            borderColor: "oklch(0.75 0.18 195 / 0.2)",
          }}
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left font-display text-base font-medium py-2 px-3 rounded-lg transition-all duration-200"
                style={{ color: "oklch(0.85 0.04 265)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "oklch(0.75 0.18 195 / 0.1)";
                  (e.currentTarget as HTMLElement).style.color = "oklch(0.75 0.18 195)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "oklch(0.85 0.04 265)";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
