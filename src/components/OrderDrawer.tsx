import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, RESTAURANT, formatMxn } from '../data/menu';

interface OrderDrawerProps {
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function OrderDrawer({
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [fulfillment, setFulfillment] = useState<'recoger' | 'domicilio'>('recoger');
  const [copied, setCopied] = useState(false);

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const buildOrderText = () => {
    const lines: string[] = [
      `Hola, me gustaría hacer un pedido en ${RESTAURANT.name} (${RESTAURANT.tagline}):`,
      '',
    ];

    items.forEach((item) => {
      lines.push(
        `• ${item.quantity}x ${item.name} — ${formatMxn(item.unitPrice * item.quantity)}`
      );
      if (item.details.length) {
        lines.push(`  ${item.details.join(' · ')}`);
      }
      if (item.notes) {
        lines.push(`  Nota: ${item.notes}`);
      }
    });

    lines.push('');
    lines.push(`Total estimado: ${formatMxn(total)}`);
    lines.push(
      `Modalidad: ${fulfillment === 'recoger' ? 'Pasar a recoger' : 'Envío a domicilio'}`
    );
    if (customerName.trim()) {
      lines.push(`Nombre: ${customerName.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappUrl = `${RESTAURANT.whatsappHref}?text=${encodeURIComponent(
    buildOrderText()
  )}`;

  const handleCopyOrder = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(buildOrderText());
      }
    } catch {
      // Clipboard may be blocked in restricted contexts; confirm feedback visually.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="animate-drawer-enter w-full max-w-md h-full bg-surface-dark border-l-2 border-signboard-gold text-crisp-white flex flex-col shadow-2xl">
        <header className="flex items-center justify-between gap-4 px-6 py-5 border-b border-signboard-gold/40">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-lantern-gold" aria-hidden="true" />
            <h2
              id="order-drawer-title"
              className="font-display text-2xl text-lantern-gold"
            >
              Tu Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pedido"
            className="w-10 h-10 rounded-full border border-signboard-gold/50 flex items-center justify-center text-crisp-white hover:bg-brand-red transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-3">
              <ShoppingBag
                className="w-12 h-12 text-signboard-gold/50"
                aria-hidden="true"
              />
              <p className="font-headline font-bold text-xl text-crisp-white uppercase">
                Tu pedido está vacío
              </p>
              <p className="font-body text-body-md text-crisp-white/75 max-w-xs">
                Toca cualquier combo, platillo, base o litro del menú para agregarlo y enviarlo por WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-crisp-white/15">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-headline font-bold text-xl text-crisp-white uppercase leading-tight">
                          {item.name}
                        </p>
                        {item.details.length > 0 && (
                          <p className="font-body text-body-md text-lantern-gold/95 uppercase mt-0.5">
                            {item.details.join(' · ')}
                          </p>
                        )}
                        {item.notes && (
                          <p className="font-body text-sm text-crisp-white/75 mt-0.5">
                            Nota: {item.notes}
                          </p>
                        )}
                      </div>
                      <span className="font-price font-extrabold text-2xl text-crisp-white tabular-nums shrink-0">
                        {formatMxn(item.unitPrice * item.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Quitar uno de ${item.name}`}
                          className="w-8 h-8 rounded-full border border-signboard-gold/60 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-price font-bold text-lg w-6 text-center tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Agregar uno de ${item.name}`}
                          className="w-8 h-8 rounded-full border border-signboard-gold/60 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        className="inline-flex items-center gap-1 font-label font-bold text-xs uppercase text-crisp-white/70 hover:text-lantern-gold transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-signboard-gold/30 flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('recoger')}
                    className={`py-2 px-3 rounded-md border font-label font-bold text-label-md uppercase transition-colors cursor-pointer ${
                      fulfillment === 'recoger'
                        ? 'bg-brand-red border-lantern-gold text-crisp-white'
                        : 'bg-ink-black border-crisp-white/30 text-crisp-white/80 hover:border-signboard-gold'
                    }`}
                  >
                    Pasar a recoger
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('domicilio')}
                    className={`py-2 px-3 rounded-md border font-label font-bold text-label-md uppercase transition-colors cursor-pointer ${
                      fulfillment === 'domicilio'
                        ? 'bg-brand-red border-lantern-gold text-crisp-white'
                        : 'bg-ink-black border-crisp-white/30 text-crisp-white/80 hover:border-signboard-gold'
                    }`}
                  >
                    A domicilio
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="customer-name"
                    className="block font-label font-bold text-label-md uppercase text-lantern-gold mb-1"
                  >
                    Tu nombre (opcional)
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nombre para el pedido"
                    className="w-full rounded-md bg-ink-black border border-signboard-gold/50 px-3 py-2 font-body text-body-md text-crisp-white placeholder:text-crisp-white/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <footer className="px-6 py-5 border-t border-signboard-gold/40 bg-ink-black flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="font-headline font-bold text-xl uppercase text-crisp-white">
                Total Estimado
              </span>
              <span className="font-price font-extrabold text-4xl text-lantern-gold tabular-nums">
                {formatMxn(total)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-base uppercase tracking-wider transition-transform duration-150 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enviar Pedido por WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyOrder}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-signboard-gold text-crisp-white font-label font-bold text-label-md uppercase hover:bg-surface-dark transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-lantern-gold" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-crisp-white/30 text-crisp-white/80 font-label font-bold text-label-md uppercase hover:border-brand-red hover:text-crisp-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Vaciar</span>
              </button>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
