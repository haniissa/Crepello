import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { PatioSection } from './components/PatioSection';
import { ReservationModal } from './components/ReservationModal';
import { VisitSection } from './components/VisitSection';
import { fetchMenu, fetchServices, requestOrderPreview } from './lib/api';
import {
  computeOrderPreview,
  I18N,
  MENU_ITEMS,
  SERVICE_OPTIONS,
  type Language,
  type MenuCategory,
  type MenuItem,
  type OrderPreviewResult,
  type ServiceKey,
  type ServiceOption,
} from './shared/catalog';

const BAG_STORAGE_KEY = 'crepello_bag_v1';

function readInitialBag(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const result: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof qty === 'number' && Number.isInteger(qty) && qty > 0 && qty <= 50) {
        result[id] = qty;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCat, setActiveCat] = useState<MenuCategory>('sweets');
  const [activeService, setActiveService] = useState<ServiceKey>('delivery');
  const [services, setServices] = useState<ServiceOption[]>(SERVICE_OPTIONS);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    MENU_ITEMS.filter((item) => item.cat === 'sweets'),
  );
  const [menuLoading, setMenuLoading] = useState(false);

  const [bag, setBag] = useState<Record<string, number>>(readInitialBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const bagItemsArray = useMemo(
    () =>
      Object.entries(bag)
        .filter(([, qty]) => qty > 0)
        .map(([id, quantity]) => ({ id, quantity })),
    [bag],
  );

  const [orderPreview, setOrderPreview] = useState<OrderPreviewResult>(() =>
    computeOrderPreview({
      items: bagItemsArray,
      service: 'delivery',
      lang: 'en',
    }),
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', 'crepello');
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    let cancelled = false;
    fetchServices().then((res) => {
      if (!cancelled) setServices(res.services);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setMenuLoading(true);
    fetchMenu(activeCat).then((res) => {
      if (!cancelled) {
        setMenuItems(res.items);
        setMenuLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeCat]);

  useEffect(() => {
    let cancelled = false;
    setPreviewLoading(true);
    const optimistic = computeOrderPreview({
      items: bagItemsArray,
      service: activeService,
      lang,
    });
    setOrderPreview(optimistic);

    requestOrderPreview({
      items: bagItemsArray,
      service: activeService,
      lang,
    })
      .then((res) => {
        if (!cancelled) {
          setOrderPreview(res);
          setPreviewLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setPreviewLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [bagItemsArray, activeService, lang]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAddItem = (item: MenuItem) => {
    setBag((prev) => ({
      ...prev,
      [item.id]: Math.min(50, (prev[item.id] ?? 0) + 1),
    }));
    showToast(`${I18N[lang].addedToast}: ${item[lang].name}`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBag((prev) => {
      const next = Math.max(0, Math.min(50, (prev[id] ?? 0) + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const handleRemoveItem = (id: string) => {
    setBag((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleClearBag = () => {
    setBag({});
  };

  const bagCount = orderPreview.itemCount;

  return (
    <div className="min-h-screen flex flex-col bg-crepello-surface text-crepello-ink">
      <Header
        lang={lang}
        bagCount={bagCount}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onOpenBag={() => setBagOpen(true)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          services={services}
          activeService={activeService}
          onSelectService={setActiveService}
          onOpenReserve={() => setReserveOpen(true)}
        />

        <MenuSection
          lang={lang}
          activeCat={activeCat}
          items={menuItems}
          loading={menuLoading}
          onSelectCategory={setActiveCat}
          onAddItem={handleAddItem}
        />

        <PatioSection
          lang={lang}
          onOpenReserve={() => setReserveOpen(true)}
        />

        <VisitSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <OrderBagDrawer
        open={bagOpen}
        lang={lang}
        service={activeService}
        preview={orderPreview}
        loading={previewLoading}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <ReservationModal
        open={reserveOpen}
        lang={lang}
        onClose={() => setReserveOpen(false)}
        onSuccessToast={showToast}
      />

      {toast ? (
        <div
          className="toast toast-bottom toast-center z-50 pointer-events-none"
          role="status"
          aria-live="polite"
        >
          <div className="alert bg-crepello-ink text-white border border-crepello-border rounded-2xl shadow-xl py-2.5 px-4 text-sm font-semibold">
            <span>{toast}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
