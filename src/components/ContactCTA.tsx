import React from "react";
import { ArrowUpRight, Phone, Mail, Clock, MapPin, Instagram, Facebook } from "lucide-react";

export default function ContactCTA() {
  return (
    <div id="contatti-sezione">
      {/* SECTION 9: CTA FINALE (Sfondo inchiostro #1C1A17) */}
      <section className="bg-inchiostro text-white py-20 md:py-28 relative overflow-hidden">
        {/* Subtle background glow or accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-verde-pino/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-carta-scura/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-semibold mb-4 block">
            IL TUO EVENTO SU MISURA
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-tight mb-10 max-w-2xl mx-auto">
            Raccontaci il tuo evento, <br />
            pensiamo noi <span className="italic font-light text-white/90">al resto.</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* WhatsApp Link */}
            <a
              id="cta-final-whatsapp"
              href="https://wa.me/393773945391"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-inchiostro font-sans text-xs uppercase tracking-widest font-semibold hover:bg-verde-pino hover:text-white transition-all duration-300"
            >
              WhatsApp
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Telephone Link */}
            <a
              id="cta-final-call"
              href="tel:+393773945391"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/30 text-white font-sans text-xs uppercase tracking-widest font-medium hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              Chiama ora
              <Phone className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 10: CONTATTI (Layout a due colonne) */}
      <section id="contatti" className="bg-carta py-24 md:py-32 border-b border-pietra/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
            
            {/* Left Column: Address, Phone, Email, Hours, Socials */}
            <div className="lg:col-span-5 flex flex-col justify-between text-left">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-verde-pino font-semibold mb-3 block">
                  CONTATTI & ACCREDITO
                </span>
                <h3 className="font-display text-4xl text-inchiostro font-normal tracking-tight mb-10">
                  Vieni a <span className="italic font-light">trovarci.</span>
                </h3>

                {/* Info Items List */}
                <div className="space-y-8">
                  {/* Indirizzo */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 p-1 text-verde-pino">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-inchiostro-tenue block mb-1">
                        Indirizzo
                      </span>
                      <a
                        href="https://www.google.com/maps/place/Spazio+Eventi+Paterno'+corso+sicilia/@37.567022,14.9134521,17z/data=!4m16!1m9!3m8!1s0x131151e8e4f7a01b:0x34ddec79cc14017c!2sSpazio+Eventi+Paterno'+corso+sicilia!8m2!3d37.5669813!4d14.913526!9m1!1b1!16s%2Fg%2F11s7wmlnmr!3m5!1s0x131151e8e4f7a01b:0x34ddec79cc14017c!8m2!3d37.5669813!4d14.913526!16s%2Fg%2F11s7wmlnmr?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-sm text-inchiostro hover:text-verde-pino transition-colors font-medium"
                      >
                        Corso Sicilia, 95047 Paternò (CT)
                      </a>
                    </div>
                  </div>

                  {/* Telefono */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 p-1 text-verde-pino">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-inchiostro-tenue block mb-1">
                        Telefono / WhatsApp
                      </span>
                      <a
                        href="tel:+393773945391"
                        className="font-sans text-sm text-inchiostro hover:text-verde-pino transition-colors font-medium block"
                      >
                        377 394 5391
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 p-1 text-verde-pino">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-inchiostro-tenue block mb-1">
                        Email
                      </span>
                      <a
                        href="mailto:spazioeventipaterno@gmail.com"
                        className="font-sans text-sm text-inchiostro hover:text-verde-pino transition-colors font-medium"
                      >
                        spazioeventipaterno@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Orari */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 p-1 text-verde-pino">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-inchiostro-tenue block mb-1">
                        Disponibilità
                      </span>
                      <p className="font-sans text-sm text-inchiostro font-medium">
                        Disponibile 24 ore su 24, su prenotazione
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-12 pt-8 border-t border-pietra/50">
                <span className="font-sans text-[10px] uppercase tracking-widest text-inchiostro-tenue block mb-4">
                  Seguici sui canali social
                </span>
                <div className="flex gap-4">
                  {/* Instagram */}
                  <a
                    id="social-instagram"
                    href="https://www.instagram.com/spazio_eventi"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-pietra text-xs text-inchiostro hover:border-verde-pino hover:text-verde-pino transition-colors font-medium"
                  >
                    <Instagram className="w-4 h-4 text-inchiostro-tenue group-hover:text-verde-pino" />
                    @spazio_eventi
                  </a>

                  {/* TikTok */}
                  <a
                    id="social-tiktok"
                    href="https://www.tiktok.com/@salafestespazioeventi"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-pietra text-xs text-inchiostro hover:border-verde-pino hover:text-verde-pino transition-colors font-medium"
                  >
                    {/* Custom elegant text for Tiktok icon since we import only standard Lucide */}
                    <span className="font-mono text-xs font-bold leading-none tracking-tight">𝅘𝅥𝅮</span>
                    TikTok
                  </a>

                  {/* Facebook */}
                  <a
                    id="social-facebook"
                    href="https://www.facebook.com/spazioeventipaterno"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-pietra text-xs text-inchiostro hover:border-verde-pino hover:text-verde-pino transition-colors font-medium"
                  >
                    <Facebook className="w-4 h-4 text-inchiostro-tenue group-hover:text-verde-pino" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Google Maps Iframe */}
            <div className="lg:col-span-7 h-[380px] lg:h-auto min-h-[350px] w-full border border-pietra p-2 bg-carta-scura flex">
              <iframe
                title="Mappa di Spazio Eventi a Paternò"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3161.4284144349944!2d14.9134521!3d37.567022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x131151e8e4f7a01b%3A0x34ddec79cc14017c!2sSpazio+Eventi+Paterno&#39;+corso+sicilia!5e0!3m2!1sit!2sit!4v1783935200000!5m2!1sit!2sit"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="filter contrast-95 brightness-[98%] grayscale-[10%]"
              ></iframe>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
