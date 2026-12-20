import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface DishPlateProps {
  src: string;
  alt: string;
  sizeClassName: string;
}

export function DishPlate({ src, alt, sizeClassName }: DishPlateProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${sizeClassName} rounded-full border-4 border-signboard-gold bg-ink-black shadow-xl flex flex-col items-center justify-center p-4 text-center`}
      >
        <UtensilsCrossed className="w-8 h-8 text-lantern-gold mb-1" aria-hidden="true" />
        <span className="font-script italic text-sm text-crisp-white leading-tight">
          Jhon&apos;s Wok
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClassName} rounded-full object-cover border-4 border-signboard-gold shadow-xl bg-ink-black`}
    />
  );
}

interface BrandLogoProps {
  src: string;
  alt: string;
}

export function BrandLogo({ src, alt }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="bg-signboard-gold p-1 menu-plaque-clip shadow-xl">
        <div className="bg-ink-black px-8 py-5 menu-plaque-clip border border-signboard-gold text-center">
          <p className="font-display text-3xl text-crisp-white tracking-wide leading-none">
            Jhon&apos;s Wok
          </p>
          <p className="font-script italic text-xl text-lantern-gold mt-1">
            China Express
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-48 md:w-56 h-auto object-contain"
    />
  );
}
