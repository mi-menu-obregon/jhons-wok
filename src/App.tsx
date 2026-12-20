import { useEffect, useState } from 'react';
import { MapPin, ShoppingBag } from 'lucide-react';
import { BrandFrame } from './components/BrandFrame';
import { ContactBoard } from './components/ContactBoard';
import { CustomizeModal } from './components/CustomizeModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MenuBoard } from './components/MenuBoard';
import { OrderDrawer } from './components/OrderDrawer';
import {
  CartItem,
  MENU_PRODUCTS,
  MenuFilter,
  ViewMode,
  formatMxn,
} from './data/menu';

const CART_STORAGE_KEY = 'jhons-wok-order-v1';

const MENU_FILTERS: { id: MenuFilter; label: string }[] = [
  { id: 'all', label: 'Todo el Menú' },
  { id: 'combos', label: 'Combos Wok' },
  { id: 'platillos', label: 'Platillos y Bases' },
  { id: 'familiar', label: 'Familiar y Litros' },
];

function getInitialView(): ViewMode {
  return window.location.hash === '#contacto' ? 'contacto' : 'menu';
}

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<ViewMode>(getInitialView);
  const [filter, setFilter] = useState<MenuFilter>('all');
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [activeProduct, setActiveProduct] = useState<{
    id: string;
    preselected?: string;
  } | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [cart]);

  useEffect(() => {
    const handleHashChange = () => {
      setView(getInitialView());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title =
      view === 'menu'
        ? "Menú — Jhon's Wok China Express"
        : "Ubicación y Contacto — Jhon's Wok China Express";
  }, [view]);

  const navigateTo = (nextView: ViewMode) => {
    setView(nextView);
    window.location.hash = nextView === 'contacto' ? 'contacto' : 'menu';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  };

  const handleAddToCart = (newItem: Omit<CartItem, 'key'>) => {
    const key = JSON.stringify({
      id: newItem.productId,
      details: newItem.details,
      notes: newItem.notes || '',
    });

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, { ...newItem, key }];
    });

    setActiveProduct(null);
    showToast(`Agregado: ${newItem.quantity}x ${newItem.name}`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClear = () => {
    setCart([]);
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const selectedProductObj = activeProduct
    ? MENU_PRODUCTS[activeProduct.id]
    : null;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-brand-red">
      <BrandFrame />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 py-6 flex flex-col gap-6">
        <Header signboardTitle={view === 'menu' ? 'MENU' : 'CONTACTO'} />

        {view === 'menu' ? (
          <nav
            aria-label="Categorías del menú"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {MENU_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`inline-flex items-center justify-center px-6 py-2 rounded-full font-label font-bold text-label-md uppercase tracking-wider transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-ink-black text-crisp-white border border-signboard-gold hover:bg-surface-dark'
                      : 'bg-brand-red-dark text-crisp-white border border-crisp-white/60 hover:bg-ink-black'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => navigateTo('contacto')}
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-label-md uppercase tracking-wider transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ubicación y Contacto</span>
            </button>

            {totalCount > 0 && (
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-ink-black text-lantern-gold border border-lantern-gold font-label font-bold text-label-md uppercase tracking-wider transition-colors duration-150 hover:bg-surface-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Pedido ({totalCount}) · {formatMxn(totalAmount)}
                </span>
              </button>
            )}
          </nav>
        ) : (
          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => navigateTo('menu')}
              className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-brand-red-dark text-crisp-white border border-crisp-white/60 font-label font-bold text-label-md uppercase tracking-wider transition-colors duration-150 hover:bg-ink-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-lantern-gold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Menú</span>
            </button>
            <button
              type="button"
              aria-current="page"
              className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-ink-black text-crisp-white border border-signboard-gold font-label font-bold text-label-md uppercase tracking-wider whitespace-nowrap shrink-0"
            >
              <span>Ubicación y Contacto</span>
            </button>
            {totalCount > 0 && (
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-lantern-gold text-ink-black font-label font-bold text-label-md uppercase tracking-wider transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crisp-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Pedido ({totalCount}) · {formatMxn(totalAmount)}
                </span>
              </button>
            )}
          </nav>
        )}

        {view === 'menu' ? (
          <MenuBoard
            filter={filter}
            onSelectProduct={(id, preselected) =>
              setActiveProduct({ id, preselected })
            }
          />
        ) : (
          <ContactBoard onNavigateMenu={() => navigateTo('menu')} />
        )}

        <Footer />
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-5 py-2.5 rounded-full bg-ink-black text-lantern-gold border border-signboard-gold shadow-xl font-label font-bold text-label-md uppercase tracking-wider whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {selectedProductObj && (
        <CustomizeModal
          product={selectedProductObj}
          preselectedOption={activeProduct?.preselected}
          onClose={() => setActiveProduct(null)}
          onAdd={handleAddToCart}
        />
      )}

      {orderOpen && (
        <OrderDrawer
          items={cart}
          onClose={() => setOrderOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={handleClear}
        />
      )}
    </div>
  );
}
