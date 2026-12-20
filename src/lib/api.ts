import {
  buildWhatsAppReservationUrl,
  computeOrderPreview,
  MENU_ITEMS,
  orderPreviewSchema,
  reservationSchema,
  SERVICE_OPTIONS,
  type MenuCategory,
  type MenuItem,
  type OrderPreviewInput,
  type OrderPreviewResult,
  type ReservationInput,
  type ReservationRecord,
  type ServiceOption,
} from '../shared/catalog';

const API_TIMEOUT_MS = 2800;

async function fetchJsonWithTimeout<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers || {}),
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP_${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeout);
  }
}

function generateLocalReference(): string {
  const arr = new Uint32Array(1);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    return `CRP-${1000 + (arr[0] % 9000)}`;
  }
  return `CRP-${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function fetchMenu(category?: MenuCategory | 'all'): Promise<{
  items: MenuItem[];
  source: 'hono' | 'demo';
}> {
  const query = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
  try {
    const data = await fetchJsonWithTimeout<{ items: MenuItem[] }>(`/api/menu${query}`);
    if (Array.isArray(data.items) && data.items.length > 0) {
      return { items: data.items, source: 'hono' };
    }
  } catch {
    // Graceful static fallback for GitHub Pages demo hosting
  }

  const fallback =
    category && category !== 'all'
      ? MENU_ITEMS.filter((item) => item.cat === category)
      : MENU_ITEMS;
  return { items: fallback, source: 'demo' };
}

export async function fetchServices(): Promise<{
  services: ServiceOption[];
  source: 'hono' | 'demo';
}> {
  try {
    const data = await fetchJsonWithTimeout<{ services: ServiceOption[] }>('/api/services');
    if (Array.isArray(data.services) && data.services.length > 0) {
      return { services: data.services, source: 'hono' };
    }
  } catch {
    // Graceful static fallback for GitHub Pages demo hosting
  }
  return { services: SERVICE_OPTIONS, source: 'demo' };
}

export async function requestOrderPreview(
  input: OrderPreviewInput,
): Promise<OrderPreviewResult> {
  const validated = orderPreviewSchema.parse(input);
  try {
    return await fetchJsonWithTimeout<OrderPreviewResult>('/api/orders/preview', {
      method: 'POST',
      body: JSON.stringify(validated),
    });
  } catch {
    // Static GitHub Pages fallback uses the identical canonical calculator
    return computeOrderPreview(validated);
  }
}

export async function submitReservation(
  input: ReservationInput,
): Promise<{ reservation: ReservationRecord; source: 'hono' | 'demo' }> {
  const validated = reservationSchema.parse(input);
  try {
    const data = await fetchJsonWithTimeout<{ reservation: ReservationRecord }>(
      '/api/reservations',
      {
        method: 'POST',
        body: JSON.stringify(validated),
      },
    );
    return { reservation: data.reservation, source: 'hono' };
  } catch (err) {
    if (err instanceof Error && err.message === 'HTTP_400') {
      throw new Error('VALIDATION_ERROR');
    }

    // Static GitHub Pages fallback mirrors server confirmation flow
    const baseRecord: Omit<ReservationRecord, 'whatsappUrl'> = {
      reference: generateLocalReference(),
      name: validated.name,
      phone: validated.phone,
      guests: validated.guests,
      date: validated.date,
      time: validated.time,
      seatingArea: validated.seatingArea,
      notes: validated.notes ?? '',
      lang: validated.lang,
      createdAt: new Date().toISOString(),
    };

    return {
      reservation: {
        ...baseRecord,
        whatsappUrl: buildWhatsAppReservationUrl(baseRecord),
      },
      source: 'demo',
    };
  }
}
