import { useMemo, useState } from "react";

const STORAGE_KEY = "hirfa.v1.budget";

// قراءة آمنة من LocalStorage؛ عند عدم وجود بيانات نبدأ بقائمة فارغة.
function readBudget() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    const parsed = value ? JSON.parse(value) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    console.error("تعذرت قراءة الميزانية المحفوظة:", error);
    return {};
  }
}

// حفظ مفتاح الميزانية فقط دون التأثير على مفاتيح الفريق الأخرى.
function writeBudget(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("تعذر حفظ الميزانية:", error);
    return false;
  }
}

// Hook يحتوي على بيانات الميزانية وكل عمليات الإضافة والتعديل والحذف.
export function useBudget() {
  const [saved] = useState(readBudget);
  const [limit, setLimit] = useState(saved.limit ?? "");
  const [items, setItems] = useState(Array.isArray(saved.items) ? saved.items : []);
  const [newItem, setNewItem] = useState({ name: "", quantity: 1, unitPrice: "", optional: false });
  const [message, setMessage] = useState("");

  // لا يُحسب إلا البند الفعّال، والسعر = الكمية × سعر الوحدة.
  const total = useMemo(
    () => items.reduce((sum, item) => sum + (item.enabled ? Number(item.quantity) * Number(item.unitPrice) : 0), 0),
    [items],
  );
  const numericLimit = limit === "" ? 0 : Number(limit);
  const remaining = numericLimit - total;
  const usage = numericLimit > 0 ? Math.round((total / numericLimit) * 100) : null;

  function changeNewItem(field, value) {
    setNewItem((previous) => ({ ...previous, [field]: value }));
  }

  // إضافة بند بعد التحقق من الاسم والكمية والسعر.
  function addItem(event) {
    event.preventDefault();
    const name = newItem.name.trim();
    const quantity = Number(newItem.quantity);
    const unitPrice = Number(newItem.unitPrice);
    if (!name || !Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(unitPrice) || unitPrice < 0) {
      setMessage("أدخل اسم البند وكمية موجبة وسعراً صحيحاً.");
      return;
    }
    setItems((previous) => [
      ...previous,
      {
        id: `budget-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
        name,
        quantity,
        unitPrice,
        optional: Boolean(newItem.optional),
        enabled: true,
      },
    ]);
    setNewItem({ name: "", quantity: 1, unitPrice: "", optional: false });
    setMessage("تمت إضافة البند إلى القائمة.");
  }

  // تعديل أي حقل في البند مع إنشاء نسخة جديدة من المصفوفة.
  function updateItem(id, field, value) {
    setItems((previous) => previous.map((item) => {
      if (item.id !== id) return item;
      if (field === "optional") return { ...item, optional: Boolean(value), enabled: value ? item.enabled : true };
      if (field === "quantity" || field === "unitPrice") {
        const number = Number(value);
        if (value === "" || !Number.isFinite(number) || number < 0 || (field === "quantity" && number === 0)) {
          return { ...item, [field]: value };
        }
        return { ...item, [field]: number };
      }
      return { ...item, [field]: value };
    }));
  }

  function toggleItem(id) {
    setItems((previous) => previous.map((item) => item.id === id && item.optional ? { ...item, enabled: !item.enabled } : item));
  }

  function removeItem(id) {
    setItems((previous) => previous.filter((item) => item.id !== id));
  }

  // حفظ النموذج داخل hirfa.v1.budget فقط.
  function saveBudget() {
    if (limit === "" || !Number.isFinite(numericLimit) || numericLimit < 0) {
      setMessage("أدخل سقف ميزانية صحيحاً، ويمكن أن يكون صفراً.");
      return;
    }
    if (items.some((item) => !item.name.trim() || Number(item.quantity) <= 0 || !Number.isFinite(Number(item.unitPrice)) || Number(item.unitPrice) < 0)) {
      setMessage("راجع أسماء البنود والكميات والأسعار قبل الحفظ.");
      return;
    }
    const latest = readBudget();
    const success = writeBudget({ ...latest, limit: numericLimit, items });
    setMessage(success ? "حُفظت الميزانية محلياً على هذا الجهاز." : "تعذر حفظ الميزانية في هذا المتصفح.");
  }

  return {
    limit, setLimit, items, newItem, changeNewItem, addItem, updateItem,
    toggleItem, removeItem, total, remaining, usage,
    exceeded: remaining < 0, saveBudget, message,
  };
}
