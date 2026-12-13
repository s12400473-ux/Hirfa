import { useEffect, useRef, useState } from 'react';

// تحميل المنتج وخياراته وحفظه في السلة أو المفضلة.

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');

export async function request(path, { method = 'GET', body, signal } = {}) {
  const response = await fetch(API_BASE + path, {
    method,
    signal,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (!response.ok) {
    const error = new Error('HTTP ' + response.status);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export function assetUrl(path) {
  return path ? new URL(path, API_BASE + '/').href : undefined;
}

export function useApi(load, key = '') {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function run() {
      try {
        const data = await load(key, controller.signal);
        if (!controller.signal.aborted) setResult({ key, attempt, data });
      } catch (error) {
        if (!controller.signal.aborted) setResult({ key, attempt, error });
      }
    }
    run();
    return () => controller.abort();
  }, [load, key, attempt]);

  const current = result?.key === key && result.attempt === attempt ? result : null;
  return {
    data: current?.data,
    error: current?.error,
    loading: !current,
    retry: () => setAttempt(previous => previous + 1)
  };
}

const fallbackMaterials = {
  'prod-02': 'خزف وفخار', 'prod-03': 'نحاس ومعادن', 'prod-04': 'خشب طبيعي',
  'prod-05': 'صوف وقطن', 'prod-06': 'خشب طبيعي', 'prod-07': 'خزف وفخار',
  'prod-08': 'خشب طبيعي', 'prod-09': 'نحاس ومعادن', 'prod-10': 'صوف وقطن',
  'prod-11': 'خشب طبيعي', 'prod-12': 'خشب طبيعي'
};

function productView(product, providers) {
  const gallery = [...new Set([product.imagePath, ...(product.gallery || [])].filter(Boolean))];
  return {
    ...product,
    images: gallery.map(assetUrl),
    workshop: providers.find(provider => provider.id === product.providerId)?.name,
    material: product.material || fallbackMaterials[product.id]
  };
}

export async function loadProduct(id, signal) {
  const detail = await request('/products/' + encodeURIComponent(id), { signal });
  const [products, providers] = await Promise.all([
    request('/products', { signal }),
    request('/providers', { signal })
  ]);
  const related = (detail.relatedProductIds || [])
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);
  return {
    item: productView(detail, providers),
    related: related.map(product => productView(product, providers))
  };
}

function loadFavorites(_, signal) {
  return request('/favorites', { signal });
}

export function isFavorite(favorites, product) {
  return favorites.some(item => item.type === 'product' && item.id === product.id);
}

export function useFavorites() {
  const remote = useApi(loadFavorites);
  const [favorites, setFavorites] = useState([]);
  const [pending, setPending] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    if (remote.data) setFavorites(remote.data);
  }, [remote.data]);

  async function toggle(product) {
    if (busy.current) return null;
    busy.current = true;
    setPending(true);
    try {
      const current = await request('/favorites');
      if (isFavorite(current, product)) {
        await request('/favorites/' + encodeURIComponent(product.id), { method: 'DELETE' });
        setFavorites(current.filter(item => item.type !== 'product' || item.id !== product.id));
        return { text: 'أُزيل من المفضلة.' };
      }
      const saved = await request('/favorites', {
        method: 'POST',
        body: { type: 'product', id: product.id, name: product.name }
      });
      setFavorites([...current, saved]);
      return { text: 'حُفظ في المفضلة.' };
    } catch {
      return { text: 'تعذّر تحديث المفضلة. جرّب مرة ثانية.', error: true };
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return { favorites, toggle, pending, loading: remote.loading, error: remote.error, retry: remote.retry };
}

function sameOptions(left = {}, right = {}) {
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length && keys.every(key => left[key] === right[key]);
}

export async function addToCart(type, item, quantity, days, unitPrice, options) {
  try {
    const lines = type === 'product' ? await request('/cart?type=product&sourceId=' + encodeURIComponent(item.id)) : [];
    const match = lines.find(line =>
      line.unitPrice === unitPrice && Number.isSafeInteger(line.quantity) &&
      line.quantity > 0 && sameOptions(line.options ?? {}, options ?? {})
    );
    if (match) {
      await request('/cart/' + encodeURIComponent(match.id), {
        method: 'PATCH',
        body: { quantity: match.quantity + quantity }
      });
    } else {
      const key = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
      const line = { id: 'line-' + key, type, sourceId: item.id, name: item.name, quantity, days, unitPrice };
      if (options && Object.keys(options).length) line.options = options;
      await request('/cart', { method: 'POST', body: line });
    }
    return { text: 'أُضيف إلى سلة المشروع.' };
  } catch {
    return { text: 'تعذّر الحفظ في السلة. تأكد إن الـAPI شغّال وجرّب مرة ثانية.', error: true };
  }
}

export function money(value) {
  return new Intl.NumberFormat('ar-PS', { maximumFractionDigits: 2 }).format(value) + ' ₪';
}

export function detailsUrl(product) {
  return 'product-details.html?id=' + encodeURIComponent(product.id);
}

export function validCount(value) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 1 && number <= 999;
}
