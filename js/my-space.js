import { useState } from "react";
import { useMockApi } from "./services.js";
import { createId, request, useAction } from "./project-cart.js";

export { money, projectLink, projectProgress, summarize } from "./project-cart.js";
export { apiImage } from "./services.js";

export const favoriteTypes = {
  provider: { label: "مختصون وورش", href: "professional-details.html", icon: "engineering" },
  product: { label: "منتجات", href: "product-details.html", icon: "chair" },
  equipment: { label: "معدات", href: "equipment.html", icon: "handyman" },
  inspiration: { label: "إلهام", href: "inspiration.html", icon: "photo_library" }
};

export function favoriteLink(item) {
  return favoriteTypes[item.type]?.href + "?id=" + encodeURIComponent(item.id);
}

export async function createExampleProject() {
  const [draft, budget, plan, source] = await Promise.all(
    ["/draft", "/budget", "/plan", "/products"].map(path => request(path))
  );
  const item = source[0];
  return request("/projects", "POST", {
    id: createId("project"),
    title: draft.title || "تجهيز مساحة العمل",
    notes: draft.notes ?? "",
    budgetLimit: budget.limit ?? 0,
    status: "planned",
    items: item ? [{ id: "example-item", type: "product", sourceId: item.id, name: item.name, quantity: 1, days: 1, unitPrice: item.unitPrice }] : [],
    draft, budget, plan,
    tasks: [
      { id: "task-01", title: "تأكيد المقاسات", done: false },
      { id: "task-02", title: "مراجعة القطع عند الاستلام", done: false }
    ]
  });
}

export function useMySpace() {
  const [tab, setTab] = useState("projects");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const projects = useMockApi("/projects");
  const favorites = useMockApi("/favorites");
  const providers = useMockApi(tab === "favorites" ? "/providers" : null);
  const products = useMockApi(tab === "favorites" ? "/products" : null);
  const equipment = useMockApi(tab === "favorites" ? "/equipment" : null);
  const inspiration = useMockApi(tab === "inspiration" ? "/inspiration" : null);
  const action = useAction();

  function chooseTab(value) {
    setTab(value);
    setQuery("");
    setFilter("all");
  }

  function matches(text) {
    return String(text ?? "").toLowerCase().includes(query.trim().toLowerCase());
  }

  const projectList = projects.data ?? [];
  const favoriteList = (favorites.data ?? []).filter(item => favoriteTypes[item.type] && item.type !== "inspiration");
  const inspirationList = (favorites.data ?? []).filter(item => item.type === "inspiration");
  const catalogs = { provider: providers.data, product: products.data, equipment: equipment.data, inspiration: inspiration.data };
  const list = tab === "projects" ? projectList : tab === "inspiration" ? inspirationList : favoriteList;
  const visibleItems = list.filter(item => matches(item.title ?? item.name) && (filter === "all" || item.type === filter));
  const currentRequest = tab === "projects" ? projects : favorites;

  function imageFor(item) {
    return item.imagePath ?? catalogs[item.type]?.find(entry => entry.id === item.id)?.imagePath;
  }

  function remove(item) {
    const path = tab === "projects" ? "/projects/" : "/favorites/";
    if (tab === "projects" && !window.confirm("تحذف هذا المشروع؟")) return;
    return action.run(async () => {
      await request(path + encodeURIComponent(item.id), "DELETE");
      currentRequest.setData(data => data.filter(entry => entry.id !== item.id || entry.type !== item.type));
      return "تم الحذف.";
    });
  }

  function loadExample() {
    return action.run(async () => {
      if (tab === "projects") {
        const project = await createExampleProject();
        projects.setData(data => [...data, project]);
      } else {
        const type = tab === "inspiration" ? "inspiration" : "provider";
        const examples = await request(type === "inspiration" ? "/inspiration" : "/providers");
        const item = examples.find(candidate => !(favorites.data ?? []).some(saved => saved.id === candidate.id));
        if (!item) throw new Error("ما في مقترحات إضافية.");
        const favorite = await request("/favorites", "POST", { id: item.id, type, name: item.name ?? item.title });
        favorites.setData(data => [...data, favorite]);
      }
      return tab === "projects" ? "انحفظ المشروع." : "انحفظ المقترح.";
    });
  }

  return {
    tab, chooseTab, query, setQuery, filter, setFilter, currentRequest, list, visibleItems, action, imageFor,
    remove, loadExample, counts: { projects: projectList.length, favorites: favoriteList.length, inspiration: inspirationList.length }
  };
}
