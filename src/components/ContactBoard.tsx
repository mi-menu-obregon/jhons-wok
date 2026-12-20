import { useState } from 'react';
import {
  Check,
  Copy,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
} from 'lucide-react';
import { RESTAURANT } from '../data/menu';

interface ContactBoardProps {
  onNavigateMenu: () => void;
}

export function ContactBoard({ onNavigateMenu }: ContactBoardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(RESTAURANT.fullAddress);
      }
    } catch {
      // Clipboard may be blocked in restricted contexts; still confirm intent visually.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main className="border-t border-b border-crisp-white py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Address, Phone & WhatsApp */}
        <section className="lg:col-span-6 flex flex-col justify-between gap-6 lg:border-r lg:border-crisp-white lg:pr-8">
          {/* Location Block */}
          <article className="flex flex-col gap-2 border-b border-crisp-white pb-6">
            <header className="flex items-baseline gap-2 flex-wrap">
              <span className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                Nuestra
              </span>
              <span className="font-script italic text-script-lg-mobile md:text-script-lg text-crisp-white">
                Ubicación
              </span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline font-extrabold text-headline-md text-menu-yellow uppercase">
                {RESTAURANT.street}
              </p>
              <p className="font-title text-title-lg text-menu-yellow uppercase">
                {RESTAURANT.crossStreet}
              </p>
              <p className="font-title text-title-lg text-crisp-white uppercase">
                {RESTAURANT.city}
              </p>
            </div>
            <footer className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={RESTAURANT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-label-md uppercase tracking-wider transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white whitespace-nowrap shrink-0"
              >
                <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Abrir en Google Maps</span>
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-ink-black text-crisp-white border border-signboard-gold font-label font-bold text-label-md uppercase tracking-wider transition-colors duration-150 hover:bg-surface-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 shrink-0 text-lantern-gold" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copied ? 'Dirección Copiada' : 'Copiar Dirección'}</span>
              </button>
            </footer>
          </article>

          {/* Phone & WhatsApp Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <article className="bg-surface-dark border border-signboard-gold rounded-lg p-6 flex flex-col justify-between gap-4">
              <header className="flex items-center gap-2">
                <Phone className="w-6 h-6 text-lantern-gold shrink-0" aria-hidden="true" />
                <h2 className="font-headline font-extrabold text-headline-md text-lantern-gold uppercase">
                  Teléfono
                </h2>
              </header>
              <div>
                <p className="font-price font-extrabold text-price-lg-mobile text-crisp-white tabular-nums">
                  {RESTAURANT.phoneDisplay}
                </p>
              </div>
              <footer>
                <a
                  href={RESTAURANT.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 px-4 py-2 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-label-md uppercase tracking-wider transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Llamar Ahora</span>
                </a>
              </footer>
            </article>

            <article className="bg-surface-dark border border-signboard-gold rounded-lg p-6 flex flex-col justify-between gap-4">
              <header className="flex items-center gap-2">
                <MessageCircle className="w-6 h-6 text-lantern-gold shrink-0" aria-hidden="true" />
                <h2 className="font-headline font-extrabold text-headline-md text-lantern-gold uppercase">
                  WhatsApp
                </h2>
              </header>
              <div>
                <p className="font-price font-extrabold text-price-lg-mobile text-crisp-white tabular-nums">
                  {RESTAURANT.phoneDisplay}
                </p>
              </div>
              <footer>
                <a
                  href={RESTAURANT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 px-4 py-2 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-label-md uppercase tracking-wider transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white whitespace-nowrap"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enviar WhatsApp</span>
                </a>
              </footer>
            </article>
          </div>
        </section>

        {/* Right Column: Stylized Intersection Map Card */}
        <section className="lg:col-span-6 flex flex-col justify-between gap-4">
          <article className="bg-surface-dark border-2 border-signboard-gold rounded-lg p-6 flex flex-col justify-between gap-4 h-full">
            <header className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <MapPin className="w-6 h-6 text-lantern-gold shrink-0" aria-hidden="true" />
                <h2 className="font-headline font-extrabold text-headline-md text-lantern-gold uppercase">
                  Croquis de Ubicación
                </h2>
              </div>
              <span className="font-label font-bold text-label-md text-crisp-white uppercase tracking-wider">
                Ciudad Obregón, México
              </span>
            </header>

            <div className="relative w-full rounded-md overflow-hidden border border-signboard-gold/50 bg-ink-black">
              <svg
                className="w-full h-64 md:h-72 block"
                viewBox="0 0 600 320"
                role="img"
                aria-label="Mapa de intersección Calle Otancahui #1353 casi esquina con Calle 200"
              >
                <rect width="600" height="320" fill="#1C1B1B" />
                <rect x="24" y="24" width="210" height="110" rx="6" fill="#2A2828" />
                <rect x="290" y="24" width="286" height="110" rx="6" fill="#2A2828" />
                <rect x="24" y="186" width="210" height="110" rx="6" fill="#2A2828" />
                <rect x="290" y="186" width="286" height="110" rx="6" fill="#2A2828" />

                <rect x="0" y="138" width="600" height="44" fill="#0D0D0D" />
                <line
                  x1="0"
                  y1="160"
                  x2="600"
                  y2="160"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeDasharray="14 10"
                />
                <text
                  x="430"
                  y="154"
                  fill="#FFFFFF"
                  fontFamily="Barlow Condensed, sans-serif"
                  fontSize="16"
                  fontWeight="700"
                  letterSpacing="1.5"
                >
                  CALLE 200
                </text>

                <rect x="238" y="0" width="48" height="320" fill="#0D0D0D" />
                <line
                  x1="262"
                  y1="0"
                  x2="262"
                  y2="320"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeDasharray="14 10"
                />
                <text
                  x="270"
                  y="280"
                  fill="#FFFFFF"
                  fontFamily="Barlow Condensed, sans-serif"
                  fontSize="16"
                  fontWeight="700"
                  letterSpacing="1.5"
                  transform="rotate(-90 270 280)"
                >
                  CALLE OTANCAHUI
                </text>

                <circle
                  cx="298"
                  cy="112"
                  r="22"
                  fill="#E21B22"
                  stroke="#FBBF24"
                  strokeWidth="3"
                />
                <circle cx="298" cy="112" r="7" fill="#FFFFFF" />

                <rect
                  x="330"
                  y="76"
                  width="214"
                  height="52"
                  rx="8"
                  fill="#E21B22"
                  stroke="#FBBF24"
                  strokeWidth="2"
                />
                <text
                  x="344"
                  y="99"
                  fill="#FFFFFF"
                  fontFamily="Patua One, serif"
                  fontSize="17"
                >
                  Jhon&apos;s Wok
                </text>
                <text
                  x="344"
                  y="118"
                  fill="#FBBF24"
                  fontFamily="Barlow Condensed, sans-serif"
                  fontSize="14"
                  fontWeight="700"
                >
                  OTANCAHUI #1353 • CASI ESQ. 200
                </text>
              </svg>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-body font-semibold text-body-md text-crisp-white">
                {RESTAURANT.fullAddress}
              </p>
              <button
                type="button"
                onClick={onNavigateMenu}
                className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-ink-black text-crisp-white border border-signboard-gold font-label font-bold text-label-md uppercase tracking-wider transition-colors duration-150 hover:bg-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver Menú</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </main>
  );
}
