import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { BASES, CartItem, MenuProduct, PLATILLOS, formatMxn } from '../data/menu';

interface CustomizeModalProps {
  product: MenuProduct;
  preselectedOption?: string;
  onClose: () => void;
  onAdd: (item: Omit<CartItem, 'key'>) => void;
}

export function CustomizeModal({
  product,
  preselectedOption,
  onClose,
  onAdd,
}: CustomizeModalProps) {
  const [selectedBases, setSelectedBases] = useState<string[]>(() => {
    if (!product.requiredBases) return [];
    return Array.from({ length: product.requiredBases }, (_, i) =>
      i === 0 ? BASES[0] : BASES[1 % BASES.length]
    );
  });

  const [selectedPlatillos, setSelectedPlatillos] = useState<string[]>(() => {
    if (!product.requiredPlatillos) return [];
    return Array.from({ length: product.requiredPlatillos }, (_, i) =>
      i === 0 ? PLATILLOS[0] : PLATILLOS[2 % PLATILLOS.length]
    );
  });

  const [singleChoice, setSingleChoice] = useState<string>(() => {
    if (!product.singleChoiceOptions) return '';
    if (
      preselectedOption &&
      product.singleChoiceOptions.options.includes(preselectedOption)
    ) {
      return preselectedOption;
    }
    return product.singleChoiceOptions.options[0];
  });

  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const updateBaseAt = (index: number, value: string) => {
    setSelectedBases((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const updatePlatilloAt = (index: number, value: string) => {
    setSelectedPlatillos((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const details: string[] = [];

    if (product.fixedItems?.length) {
      details.push(...product.fixedItems);
    }
    if (selectedBases.length) {
      selectedBases.forEach((b, idx) =>
        details.push(
          selectedBases.length > 1 ? `Base ${idx + 1}: ${b}` : `Base: ${b}`
        )
      );
    }
    if (selectedPlatillos.length) {
      selectedPlatillos.forEach((p, idx) =>
        details.push(
          selectedPlatillos.length > 1
            ? `Platillo ${idx + 1}: ${p}`
            : `Platillo: ${p}`
        )
      );
    }
    if (product.singleChoiceOptions && singleChoice) {
      details.push(singleChoice);
    }

    onAdd({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      details,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-enter w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-dark border-2 border-signboard-gold rounded-lg text-crisp-white shadow-2xl">
        <header className="flex items-start justify-between gap-4 p-6 border-b border-signboard-gold/40">
          <div>
            <h2
              id="customize-modal-title"
              className="font-display text-3xl text-lantern-gold leading-tight"
            >
              {product.name}
            </h2>
            <p className="font-title text-lg text-crisp-white/85 uppercase mt-1">
              {product.summary}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-price font-extrabold text-3xl text-crisp-white tabular-nums">
              {formatMxn(product.price)}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="w-10 h-10 rounded-full border border-signboard-gold/50 flex items-center justify-center text-crisp-white hover:bg-brand-red hover:border-crisp-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          {product.fixedItems && product.fixedItems.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="font-headline font-bold text-lg text-lantern-gold uppercase">
                Incluye
              </p>
              <p className="font-body text-lg text-crisp-white uppercase leading-relaxed">
                {product.fixedItems.join(' · ')}
              </p>
            </div>
          )}

          {product.requiredBases &&
            selectedBases.map((baseVal, idx) => (
              <fieldset key={`base-${idx}`} className="flex flex-col gap-2">
                <legend className="font-headline font-bold text-lg text-lantern-gold uppercase mb-1">
                  {product.requiredBases && product.requiredBases > 1
                    ? `Base ${idx + 1}`
                    : 'Elige tu base'}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {BASES.map((option) => {
                    const active = baseVal === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => updateBaseAt(idx, option)}
                        className={`px-3 py-2.5 rounded-md border font-label font-bold text-label-md uppercase tracking-wide transition-colors cursor-pointer ${
                          active
                            ? 'bg-brand-red border-lantern-gold text-crisp-white'
                            : 'bg-ink-black border-crisp-white/30 text-crisp-white/85 hover:border-signboard-gold'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}

          {product.requiredPlatillos &&
            selectedPlatillos.map((platilloVal, idx) => (
              <fieldset key={`platillo-${idx}`} className="flex flex-col gap-2">
                <legend className="font-headline font-bold text-lg text-lantern-gold uppercase mb-1">
                  {product.requiredPlatillos && product.requiredPlatillos > 1
                    ? `Platillo ${idx + 1}`
                    : 'Elige tu platillo'}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PLATILLOS.map((option) => {
                    const active = platilloVal === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => updatePlatilloAt(idx, option)}
                        className={`px-3 py-2.5 rounded-md border font-label font-bold text-label-md uppercase tracking-wide text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-brand-red border-lantern-gold text-crisp-white'
                            : 'bg-ink-black border-crisp-white/30 text-crisp-white/85 hover:border-signboard-gold'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}

          {product.singleChoiceOptions && (
            <fieldset className="flex flex-col gap-2">
              <legend className="font-headline font-bold text-lg text-lantern-gold uppercase mb-1">
                {product.singleChoiceOptions.label}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.singleChoiceOptions.options.map((option) => {
                  const active = singleChoice === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSingleChoice(option)}
                      className={`px-3 py-2.5 rounded-md border font-label font-bold text-label-md uppercase tracking-wide text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-brand-red border-lantern-gold text-crisp-white'
                          : 'bg-ink-black border-crisp-white/30 text-crisp-white/85 hover:border-signboard-gold'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="item-notes"
              className="font-headline font-bold text-lg text-lantern-gold uppercase"
            >
              Notas (opcional)
            </label>
            <input
              id="item-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej. sin picante, salsa aparte, cubiertos"
              className="w-full rounded-md bg-ink-black border border-signboard-gold/50 px-3 py-2.5 font-body text-body-md text-crisp-white placeholder:text-crisp-white/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold"
            />
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-signboard-gold/40">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Reducir cantidad"
                className="w-10 h-10 rounded-full border border-signboard-gold flex items-center justify-center text-crisp-white hover:bg-brand-red transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-price font-extrabold text-2xl text-crisp-white w-8 text-center tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Aumentar cantidad"
                className="w-10 h-10 rounded-full border border-signboard-gold flex items-center justify-center text-crisp-white hover:bg-brand-red transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-base uppercase tracking-wider transition-transform duration-150 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white cursor-pointer"
            >
              <span>Agregar al Pedido</span>
              <span className="tabular-nums">
                · {formatMxn(product.price * quantity)}
              </span>
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
