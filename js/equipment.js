import { useEffect, useState } from 'react';
// Cordless Drill by HomeSpot HQ, CC BY 2.0.
// https://commons.wikimedia.org/wiki/File:Cordless_Drill_(8559707469).jpg
// https://creativecommons.org/licenses/by/2.0/
import drillImage from './images/eq-01.jpg';

// تحميل المعدات وحفظ تقدير الاستئجار في السلة.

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

function categoriesByValue(categories) {
  return Object.fromEntries(categories.map(category => [category.value, category.name]));
}

export async function loadEquipment(_, signal) {
  const [equipment, categories] = await Promise.all([
    request('/equipment', { signal }),
    request('/categories?type=equipment', { signal })
  ]);
  const items = equipment.map(item => ({
    ...item,
    image: assetUrl(item.imagePath)
      || (item.id === 'eq-01' ? drillImage : undefined)
  }));
  return { items, categories: categoriesByValue(categories) };
}

export async function addRental(item, quantity, days) {
  try {
    const key = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
    await request('/cart', {
      method: 'POST',
      body: {
        id: 'line-' + key,
        type: 'equipment',
        sourceId: item.id,
        name: item.name,
        quantity,
        days,
        unitPrice: item.unitPrice
      }
    });
    return { text: 'أُضيف إلى سلة المشروع.' };
  } catch {
    return { text: 'تعذّر الحفظ في السلة. تأكد إن الـAPI شغّال وجرّب مرة ثانية.', error: true };
  }
}

export const initialFilters = { search: '', category: '', sort: 'featured' };

export function money(value) {
  return new Intl.NumberFormat('ar-PS', { maximumFractionDigits: 2 }).format(value) + ' ₪';
}

export function validCount(value) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 1 && number <= 999;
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
