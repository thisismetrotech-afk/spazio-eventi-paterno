import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
}

export default function Header({ onNavClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Servizi", id: "servizi" },
    { label: "Location", id: "location" },
    { label: "Galleria", id: "galleria" },
    { label: "Recensioni", id: "recensioni" },
    { label: "Contatti", id: "contatti" },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-carta/90 backdrop-blur-md border-b border-pietra/40 py-3 shadow-xs"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo (Wordmark) */}
          <a
            id="logo-link"
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("hero");
            }}
            className="group flex flex-col items-center text-center focus:outline-hidden"
          >
            <span
              className={`font-display text-2xl tracking-normal transition-colors duration-500 ${
                isScrolled ? "text-inchiostro" : "text-white"
              }`}
            >
              Spazio Eventi
            </span>
            <div className="flex items-center gap-1.5 mt-0.5 select-none">
              <span
                className={`w-3.5 h-[1px] transition-colors duration-500 ${
                  isScrolled ? "bg-inchiostro-tenue/40" : "bg-white/40"
                }`}
              ></span>
              <span
                className={`text-[9px] font-sans tracking-[0.25em] uppercase font-medium transition-colors duration-500 ${
                  isScrolled ? "text-inchiostro-tenue" : "text-white/80"
                }`}
              >
                P A T E R N Ò
              </span>
              <span
                className={`w-3.5 h-[1px] transition-colors duration-500 ${
                  isScrolled ? "bg-inchiostro-tenue/40" : "bg-white/40"
                }`}
              ></span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`font-sans text-xs uppercase tracking-widest transition-colors duration-300 cursor-pointer ${
                  isScrolled
                    ? "text-inchiostro/80 hover:text-verde-pino"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:block">
            <a
              id="cta-whatsapp-header"
              href="https://wa.me/393773945391"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-xs uppercase tracking-wider font-medium border transition-all duration-300 ${
                isScrolled
                  ? "border-inchiostro bg-inchiostro text-carta hover:bg-verde-pino hover:border-verde-pino"
                  : "border-white bg-transparent text-white hover:bg-white hover:text-inchiostro"
              }`}
            >
              Richiedi preventivo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 transition-colors focus:outline-hidden ${
                isScrolled ? "text-inchiostro" : "text-white"
              }`}
              aria-label="Apri menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-carta-scura flex flex-col justify-between pt-28 pb-10 px-8"
          >
            <div className="flex flex-col gap-6 mt-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className="font-display text-3xl text-left text-inchiostro py-1 border-b border-pietra/40 hover:text-verde-pino transition-colors focus:outline-hidden"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <a
                id="mobile-cta-wa"
                href="https://wa.me/393773945391"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="w-full text-center py-4 px-6 bg-inchiostro text-carta uppercase tracking-widest text-xs font-semibold hover:bg-verde-pino transition-colors flex items-center justify-center gap-2"
              >
                Richiedi preventivo su WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="text-center text-xs text-inchiostro-tenue">
                Corso Sicilia, Paternò (CT) • 377 394 5391
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
