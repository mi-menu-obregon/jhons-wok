import { BASES, MENU_PRODUCTS, MenuFilter, PLATILLOS } from '../data/menu';

interface MenuBoardProps {
  filter: MenuFilter;
  onSelectProduct: (productId: string, preselectedOption?: string) => void;
}

export function MenuBoard({ filter, onSelectProduct }: MenuBoardProps) {
  const showCombos = filter === 'all' || filter === 'combos';
  const showPlatillos = filter === 'all' || filter === 'platillos';
  const showFamiliar = filter === 'all' || filter === 'familiar';
  const showPrimaryGrid = showCombos || showPlatillos;

  const primaryGridCols =
    filter === 'all'
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-5'
      : filter === 'combos'
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 md:grid-cols-2';

  const cardInteraction =
    'group text-left transition-colors duration-150 hover:bg-brand-red-dark/55 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lantern-gold cursor-pointer';

  return (
    <main className="border-t border-b border-crisp-white">
      {showPrimaryGrid && (
        <section
          className={`grid ${primaryGridCols} ${showFamiliar ? 'border-b border-crisp-white' : ''}`}
        >
          {showCombos && (
            <>
              {/* Column 1: Wok Individual & Wok Individual Especial */}
              <div className="flex flex-col justify-between border-b lg:border-b-0 md:border-r border-crisp-white">
                <button
                  type="button"
                  onClick={() => onSelectProduct('wok-individual')}
                  className={`p-4 border-b border-crisp-white flex flex-col justify-between gap-2 flex-1 ${cardInteraction}`}
                  aria-label="Personalizar y agregar Wok Individual ($120)"
                >
                  <header className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                      Wok
                    </span>
                    <span className="font-script italic text-script-lg-mobile md:text-script-lg text-crisp-white">
                      Individual
                    </span>
                  </header>
                  <div>
                    <p className="font-title text-title-lg text-menu-yellow uppercase">
                      {MENU_PRODUCTS['wok-individual'].summary}
                    </p>
                  </div>
                  <footer className="flex items-baseline justify-between gap-2 w-full">
                    <span className="font-label text-label-md text-lantern-gold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 uppercase tracking-wider">
                      Elegir
                    </span>
                    <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                      $120
                    </span>
                  </footer>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProduct('wok-individual-especial')}
                  className={`p-4 flex flex-col justify-between gap-2 flex-1 ${cardInteraction}`}
                  aria-label="Personalizar y agregar Wok Individual Especial ($160)"
                >
                  <header className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                      Wok
                    </span>
                    <div className="flex flex-col leading-none">
                      <span className="font-script italic text-script-md text-crisp-white">
                        Individual
                      </span>
                      <span className="font-script italic text-script-md text-crisp-white">
                        Especial
                      </span>
                    </div>
                  </header>
                  <div>
                    <p className="font-title text-title-lg text-menu-yellow uppercase">
                      {MENU_PRODUCTS['wok-individual-especial'].summary}
                    </p>
                  </div>
                  <footer className="flex items-baseline justify-between gap-2 w-full">
                    <span className="font-label text-label-md text-lantern-gold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 uppercase tracking-wider">
                      Elegir
                    </span>
                    <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                      $160
                    </span>
                  </footer>
                </button>
              </div>

              {/* Column 2: Wok 1 */}
              <button
                type="button"
                onClick={() => onSelectProduct('wok-1')}
                className={`p-4 border-b lg:border-b-0 lg:border-r border-crisp-white flex flex-col justify-between gap-2 ${cardInteraction}`}
                aria-label="Agregar Wok 1 ($205)"
              >
                <header>
                  <h2 className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                    Wok 1
                  </h2>
                </header>
                <ul className="flex flex-col gap-1">
                  {MENU_PRODUCTS['wok-1'].fixedItems?.map((item) => (
                    <li key={item}>
                      <span className="font-title text-title-lg text-menu-yellow uppercase">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <footer className="flex items-baseline justify-between gap-2 w-full pt-4">
                  <span className="font-label text-label-md text-lantern-gold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 uppercase tracking-wider">
                    Agregar
                  </span>
                  <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                    $205
                  </span>
                </footer>
              </button>

              {/* Column 3: Wok 2 */}
              <button
                type="button"
                onClick={() => onSelectProduct('wok-2')}
                className={`p-4 border-b lg:border-b-0 md:border-r border-crisp-white flex flex-col justify-between gap-2 ${cardInteraction}`}
                aria-label="Agregar Wok 2 ($210)"
              >
                <header>
                  <h2 className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                    Wok 2
                  </h2>
                </header>
                <ul className="flex flex-col gap-1">
                  {MENU_PRODUCTS['wok-2'].fixedItems?.map((item) => (
                    <li key={item}>
                      <span className="font-title text-title-lg text-menu-yellow uppercase">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <footer className="flex items-baseline justify-between gap-2 w-full pt-4">
                  <span className="font-label text-label-md text-lantern-gold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 uppercase tracking-wider">
                    Agregar
                  </span>
                  <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                    $210
                  </span>
                </footer>
              </button>

              {/* Column 4: Wok 3 */}
              <button
                type="button"
                onClick={() => onSelectProduct('wok-3')}
                className={`p-4 border-b lg:border-b-0 ${showPlatillos ? 'lg:border-r' : ''} border-crisp-white flex flex-col justify-between gap-2 ${cardInteraction}`}
                aria-label="Agregar Wok 3 ($215)"
              >
                <header>
                  <h2 className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                    Wok 3
                  </h2>
                </header>
                <ul className="flex flex-col gap-1">
                  {MENU_PRODUCTS['wok-3'].fixedItems?.map((item) => (
                    <li key={item}>
                      <span className="font-title text-title-lg text-menu-yellow uppercase">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <footer className="flex items-baseline justify-between gap-2 w-full pt-4">
                  <span className="font-label text-label-md text-lantern-gold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 uppercase tracking-wider">
                    Agregar
                  </span>
                  <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                    $215
                  </span>
                </footer>
              </button>
            </>
          )}

          {/* Column 5: Platillos & Bases */}
          {showPlatillos && (
            <div
              className={
                filter === 'platillos'
                  ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-2'
                  : 'md:col-span-2 lg:col-span-1 flex flex-col justify-between'
              }
            >
              <article
                className={`p-4 ${filter === 'platillos' ? 'border-b md:border-b-0 md:border-r' : 'border-b'} border-crisp-white flex flex-col justify-between gap-1`}
              >
                <header>
                  <h2 className="font-headline font-extrabold text-headline-md text-menu-yellow">
                    Platillos
                  </h2>
                </header>
                <ul className="flex flex-col">
                  {PLATILLOS.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onSelectProduct('platillo', item)}
                        className="w-full text-left font-title text-title-lg text-menu-yellow uppercase hover:text-crisp-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold transition-colors cursor-pointer"
                        aria-label={`Agregar platillo ${item} ($115)`}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
                <footer className="flex justify-end">
                  <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                    $115
                  </span>
                </footer>
              </article>

              <article className="p-4 flex flex-col justify-between gap-1">
                <header>
                  <h2 className="font-headline font-extrabold text-headline-md text-menu-yellow">
                    Bases
                  </h2>
                </header>
                <ul className="flex flex-col">
                  {BASES.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onSelectProduct('base', item)}
                        className="w-full text-left font-title text-title-lg text-menu-yellow uppercase hover:text-crisp-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold transition-colors cursor-pointer"
                        aria-label={`Agregar base ${item} ($75)`}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
                <footer className="flex justify-end">
                  <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
                    $75
                  </span>
                </footer>
              </article>
            </div>
          )}
        </section>
      )}

      {showFamiliar && (
        <>
          {/* Horizontal Band 1: Wok Familiar */}
          <button
            type="button"
            onClick={() => onSelectProduct('wok-familiar')}
            className="w-full px-4 py-2 border-b border-crisp-white flex flex-wrap items-center justify-center gap-4 hover:bg-brand-red-dark/55 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lantern-gold cursor-pointer"
            aria-label="Personalizar y agregar Wok Familiar ($390)"
          >
            <div className="flex items-baseline gap-2">
              <span className="font-display text-display-md-mobile md:text-display-md text-menu-yellow">
                Wok
              </span>
              <span className="font-script italic text-script-lg-mobile md:text-script-lg text-crisp-white">
                Familiar
              </span>
            </div>
            <p className="font-title text-title-lg text-menu-yellow uppercase text-center">
              2 BASES + 2 PLATILLOS + ROLLITO (DOS PLATOS).
            </p>
            <span className="font-price font-extrabold text-price-lg-mobile md:text-price-lg text-crisp-white tabular-nums">
              $390
            </span>
          </button>

          {/* Horizontal Band 2: Litros */}
          <section className="px-4 py-2 flex flex-wrap items-baseline justify-center gap-x-6 gap-y-1">
            <span className="font-script italic text-script-lg-mobile md:text-script-lg text-crisp-white">
              Litros
            </span>
            <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1">
              <button
                type="button"
                onClick={() => onSelectProduct('litro-pollo')}
                className="font-title text-title-lg text-menu-yellow uppercase hover:underline underline-offset-4 decoration-lantern-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold cursor-pointer"
              >
                POLLO{' '}
                <span className="text-crisp-white font-extrabold tabular-nums">
                  $240
                </span>
              </button>
              <span className="text-menu-yellow font-title text-title-lg" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={() => onSelectProduct('litro-arroz')}
                className="font-title text-title-lg text-menu-yellow uppercase hover:underline underline-offset-4 decoration-lantern-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold cursor-pointer"
              >
                ARROZ{' '}
                <span className="text-crisp-white font-extrabold tabular-nums">
                  $140
                </span>
              </button>
              <span className="text-menu-yellow font-title text-title-lg" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={() => onSelectProduct('litro-fideo')}
                className="font-title text-title-lg text-menu-yellow uppercase hover:underline underline-offset-4 decoration-lantern-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold cursor-pointer"
              >
                CHOW MEIN / CHOP SUEY{' '}
                <span className="text-crisp-white font-extrabold tabular-nums">
                  $180
                </span>
              </button>
              <span className="text-menu-yellow font-title text-title-lg" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={() => onSelectProduct('litro-especial')}
                className="font-title text-title-lg text-menu-yellow uppercase hover:underline underline-offset-4 decoration-lantern-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold cursor-pointer"
              >
                RES C/BRÓCOLI - COMBINACIÓN CHINA{' '}
                <span className="text-crisp-white font-extrabold tabular-nums">
                  $180
                </span>
              </button>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
