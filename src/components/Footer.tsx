import { BRAND_IMAGES } from '../data/menu';
import { BrandLogo, DishPlate } from './BrandMedia';

export function Footer() {
  return (
    <footer className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 pt-2 pb-4">
      <div className="md:col-span-4 flex justify-center md:justify-start">
        <DishPlate
          src={BRAND_IMAGES.comboFamiliarLeft.src}
          alt={BRAND_IMAGES.comboFamiliarLeft.alt}
          sizeClassName="w-48 h-48 lg:w-56 lg:h-56"
        />
      </div>

      <div className="md:col-span-4 flex flex-col items-center justify-center">
        <BrandLogo src={BRAND_IMAGES.logo.src} alt={BRAND_IMAGES.logo.alt} />
      </div>

      <div className="md:col-span-4 flex justify-center md:justify-end">
        <DishPlate
          src={BRAND_IMAGES.comboChowMeinRight.src}
          alt={BRAND_IMAGES.comboChowMeinRight.alt}
          sizeClassName="w-48 h-48 lg:w-56 lg:h-56"
        />
      </div>
    </footer>
  );
}
