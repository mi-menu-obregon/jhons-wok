import { BRAND_IMAGES } from '../data/menu';
import { DishPlate } from './BrandMedia';

interface HeaderProps {
  signboardTitle: 'MENU' | 'CONTACTO';
}

export function Header({ signboardTitle }: HeaderProps) {
  return (
    <header className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 pt-2">
      <div className="hidden md:flex md:col-span-4 items-center justify-around gap-2">
        <div className="relative">
          <DishPlate
            src={BRAND_IMAGES.beefBroccoliRice.src}
            alt={BRAND_IMAGES.beefBroccoliRice.alt}
            sizeClassName="w-36 h-36 lg:w-44 lg:h-44"
          />
        </div>
        <svg className="w-10 h-20 shrink-0" viewBox="0 0 48 96" aria-hidden="true">
          <line x1="24" y1="0" x2="24" y2="18" stroke="#0D0D0D" strokeWidth="2" />
          <rect x="16" y="18" width="16" height="6" rx="2" fill="#0D0D0D" />
          <rect x="8" y="24" width="32" height="44" rx="14" fill="#FBBF24" />
          <circle cx="24" cy="46" r="4" fill="#C00014" />
          <rect x="16" y="68" width="16" height="6" rx="2" fill="#0D0D0D" />
          <line x1="24" y1="74" x2="24" y2="92" stroke="#FBBF24" strokeWidth="3" />
        </svg>
      </div>

      <div className="md:col-span-4 flex flex-col items-center">
        <svg
          className="w-24 h-12 text-ink-black -mb-1"
          viewBox="0 0 120 60"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 12 Q60 22 110 12 L106 18 Q60 27 14 18 Z" />
          <rect x="20" y="24" width="80" height="5" />
          <rect x="34" y="18" width="7" height="42" />
          <rect x="79" y="18" width="7" height="42" />
          <rect x="57" y="19" width="6" height="8" />
        </svg>

        <div className="bg-signboard-gold p-1 menu-plaque-clip shadow-lg">
          <div className="bg-ink-black px-8 py-2 menu-plaque-clip border border-signboard-gold">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-crisp-white uppercase tracking-widest text-center whitespace-nowrap">
              {signboardTitle}
            </h1>
          </div>
        </div>
      </div>

      <div className="hidden md:flex md:col-span-4 items-center justify-around gap-2">
        <DishPlate
          src={BRAND_IMAGES.orangeChicken.src}
          alt={BRAND_IMAGES.orangeChicken.alt}
          sizeClassName="w-36 h-36 lg:w-44 lg:h-44"
        />
        <svg className="w-14 h-28 shrink-0" viewBox="0 0 56 112" aria-hidden="true">
          <line x1="28" y1="0" x2="28" y2="16" stroke="#0D0D0D" strokeWidth="2.5" />
          <rect x="18" y="16" width="20" height="7" rx="2" fill="#0D0D0D" />
          <ellipse cx="28" cy="52" rx="22" ry="30" fill="#FBBF24" />
          <ellipse cx="28" cy="52" rx="12" ry="30" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
          <rect x="18" y="81" width="20" height="7" rx="2" fill="#0D0D0D" />
          <line x1="28" y1="88" x2="28" y2="108" stroke="#FBBF24" strokeWidth="4" />
        </svg>
      </div>
    </header>
  );
}
