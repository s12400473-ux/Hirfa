import { useEffect, useRef, useState } from 'react';

// تحميل السوق وحالة المفضلة عبر الـAPI.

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

function categoriesByValue(categories) {
  return Object.fromEntries(categories.map(category => [category.value, category.name]));
}

function productView(product, providers) {
  const gallery = [...new Set([product.imagePath, ...(product.gallery || [])].filter(Boolean))];
  return {
    ...product,
    images: gallery.map(assetUrl),
    workshop: providers.find(provider => provider.id === product.providerId)?.name,
    material: product.material || fallbackMaterials[product.id]
  };
}

export async function loadProducts(_, signal) {
  const [products, categories, providers] = await Promise.all([
    request('/products', { signal }),
    request('/categories?type=product', { signal }),
    request('/providers', { signal })
  ]);
  return { items: products.map(product => productView(product, providers)), categories: categoriesByValue(categories) };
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

export const initialFilters = { search: '', category: '', sort: 'featured' };

export function money(value) {
  return new Intl.NumberFormat('ar-PS', { maximumFractionDigits: 2 }).format(value) + ' ₪';
}

export function detailsUrl(product) {
  return 'product-details.html?id=' + encodeURIComponent(product.id);
}

function normalized(text) {
  return text.trim().toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا');
}

export function filterCatalog(items, categories, { search, category, sort }) {
  const query = normalized(search);
  const results = items.filter(item => {
    const searchable = [item.name, item.workshop, item.model, item.city, item.material, item.description, categories[item.category]].filter(Boolean).join(' ');
    return (!category || category === item.category) && normalized(searchable).includes(query);
  });
  if (sort === 'asc') results.sort((a, b) => a.unitPrice - b.unitPrice);
  if (sort === 'desc') results.sort((a, b) => b.unitPrice - a.unitPrice);
  return results;
}
