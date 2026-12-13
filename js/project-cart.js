import { useRef, useState } from "react";
import { apiBase, arabicNumber, useMockApi } from "./services.js";

export { apiImage, useMenu } from "./services.js";
export { signOut } from "./home.js";

export const groups = [
  { type: "product", title: "المنتجات الحرفية الجاهزة", icon: "chair", path: "/products" },
  { type: "equipment", title: "المعدات المستأجرة", icon: "handyman", path: "/equipment" },
  { type: "service", title: "الخدمات والتفصيل", icon: "architecture", path: "/services" }
];

export async function request(path, method = "GET", data) {
  let response;
  try {
    response = await fetch(apiBase + path, {
      method,
      ...(data === undefined ? {} : {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
    });
  } catch {
    throw new Error("تعذّر الاتصال. تأكّد إن الـAPI شغّال.");
  }
  if (!response.ok) throw new Error("تعذّر تنفيذ العملية. جرّب مرة ثانية.");
  return response.status === 204 ? null : response.json();
}

export function useAction() {
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function run(action) {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setNotice("");
    setError("");

    try {
      setNotice((await action()) ?? "");
    } catch (error) {
      setError(error.message);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return { pending, notice, error, run };
}

export function money(value) {
  return new Intl.NumberFormat("ar-PS", { maximumFractionDigits: 2 }).format(value) + " ₪";
}

export function lineTotal(item) {
  if (!Number.isFinite(item.unitPrice)) return null;
  const days = item.type === "equipment" ? item.days ?? 1 : 1;
  return item.unitPrice * (item.quantity ?? 1) * days;
}

export function summarize(items) {
  let total = 0;
  let unpriced = 0;
  for (const item of items) {
    const price = lineTotal(item);
    if (price === null) unpriced++;
    else total += price;
  }
  return { total, unpriced };
}

export function projectLink(id) {
  return "project-details.html?id=" + encodeURIComponent(id);
}

export function projectProgress(project) {
  const tasks = project.tasks ?? [];
  const done = tasks.filter(task => task.done).length;
  return { done, total: tasks.length, percent: tasks.length ? Math.round(done * 100 / tasks.length) : 0 };
}

export function createId(prefix) {
  return prefix + "-" + crypto.randomUUID();
}

export function useProjectCart() {
  const cart = useMockApi("/cart");
  const products = useMockApi("/products");
  const equipment = useMockApi("/equipment");
  const services = useMockApi("/services");
  const [title, setTitle] = useState("");
  const action = useAction();
  const entries = cart.data ?? [];
  const catalog = { product: products.data, equipment: equipment.data, service: services.data };
  const summary = summarize(entries);

  function imageFor(item) {
    return catalog[item.type]?.find(entry => entry.id === item.sourceId)?.imagePath;
  }

  function changeLine(item, field, amount) {
    const path = "/cart/" + encodeURIComponent(item.id);
    const next = Math.min(999, Math.max(1, (item[field] ?? 1) + amount));
    return action.run(async () => {
      const updated = await request(path, "PATCH", { [field]: next });
      cart.setData(lines => lines.map(line => line.id === item.id ? updated : line));
      return field === "days" ? "تم تحديث مدة الاستئجار." : "تم تحديث الكمية.";
    });
  }

  function removeLine(item) {
    return action.run(async () => {
      await request("/cart/" + encodeURIComponent(item.id), "DELETE");
      cart.setData(lines => lines.filter(line => line.id !== item.id));
      return "تم حذف البند من السلة.";
    });
  }

  function loadExample() {
    return action.run(async () => {
      try {
        for (const group of groups) {
          const items = await request(group.path);
          const item = items[0];
          const id = "example-cart-" + group.type;
          if (!item || entries.some(line => line.id === id || (line.type === group.type && line.sourceId === item.id))) continue;
          const line = await request("/cart", "POST", {
            id, type: group.type, sourceId: item.id, name: item.name,
            quantity: 1, days: group.type === "equipment" ? 2 : 1,
            unitPrice: group.type === "service" ? null : item.unitPrice
          });
          cart.setData(lines => [...lines, line]);
        }
      } catch (error) {
        cart.retry();
        throw error;
      }
      return "تم تحميل مثال السلة.";
    });
  }

  function saveProject(event) {
    event.preventDefault();
    return action.run(async () => {
      if (!title.trim()) throw new Error("اكتب اسم المشروع.");
      const [items, draft, budget, plan] = await Promise.all(
        ["/cart", "/draft", "/budget", "/plan"].map(path => request(path))
      );
      if (!items.length) throw new Error("أضف بندًا للسلة أولًا.");
      const project = await request("/projects", "POST", {
        id: createId("project"),
        title: title.trim(),
        notes: draft.notes ?? "",
        status: "planned",
        budgetLimit: budget.limit ?? draft.budget ?? 0,
        items, draft, budget, plan,
        tasks: ["تأكيد الأبعاد", "مراجعة الخامات والتكلفة", "فحص البنود عند الاستلام"].map((task, index) => ({
          id: "task-" + (index + 1), title: task, done: false
        }))
      });
      window.location.assign(projectLink(project.id));
    });
  }

  const count = arabicNumber(entries.length);
  return { cart, entries, summary, title, setTitle, action, count, imageFor, changeLine, removeLine, loadExample, saveProject };
}
