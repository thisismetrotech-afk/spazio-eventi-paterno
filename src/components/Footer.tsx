import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-sezione" className="bg-carta-scura border-t border-pietra/20 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        {/* Left Side: Copyright */}
        <p className="font-sans text-xs text-inchiostro-tenue tracking-wide leading-relaxed">
          &copy; {currentYear} Spazio Eventi. Corso Sicilia, 95047 Paternò (CT). Tutti i diritti riservati.
        </p>

        {/* Right Side: Quality / Female Tagline */}
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-verde-pino/60"></span>
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-inchiostro-tenue">
            Gestione al femminile • Cura nei dettagli
          </span>
        </div>
      </div>
    </footer>
  );
}
