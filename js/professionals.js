import { useEffect, useRef, useState } from "react";

const apiBase = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");

export function apiImage(path) {
  return path ? new URL(path, apiBase + "/").href : undefined;
}

export function providerLink(id) {
  return "professional-details.html?id=" + encodeURIComponent(id);
}

export async function apiRequest(path, method = "GET", data) {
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
    throw new Error("ما قدرنا نحمّل البيانات. جرّب مرة ثانية.");
  }

  if (response.status === 404) throw new Error("ما لقينا الملف المطلوب.");
  if (!response.ok) throw new Error("ما زبطت العملية. جرّب مرة ثانية.");
  return response.status === 204 ? null : response.json();
}

export function useMockApi(path) {
  const [state, setState] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return;
    let active = true;

    async function load() {
      try {
        const data = await apiRequest(path);
        if (active) setState({ path, attempt, data });
      } catch (error) {
        if (active) setState({ path, attempt, error: error.message });
      }
    }

    load();
    return () => { active = false; };
  }, [path, attempt]);

  const current = state?.path === path && state?.attempt === attempt ? state : null;
  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(path) && !current,
    retry: () => setAttempt(previous => previous + 1),
    update(data) {
      setState({ path, attempt, data });
    }
  };
}

export function useAction() {
  const active = useRef(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function run(action) {
    if (active.current) return;
    active.current = true;
    setPending(true);
    setMessage("");
    setError("");
    try {
      setMessage(await action());
    } catch (error) {
      setError(error.message);
    } finally {
      active.current = false;
      setPending(false);
    }
  }

  return { pending, message, error, run };
}

export function useProviderActions() {
  const favorites = useMockApi("/favorites");
  const compare = useMockApi("/compare");
  const action = useAction();

  const isFavorite = id => (favorites.data ?? []).some(item => item.type === "provider" && item.id === id);
  const isCompared = id => (compare.data?.providerIds ?? []).includes(id);

  function setFavorite(provider, selected) {
    return action.run(async () => {
      const list = await apiRequest("/favorites");
      const found = list.some(item => item.id === provider.id && item.type === "provider");
      if (selected === found) {
        favorites.update(list);
        return selected ? "موجود بالمفضلة." : "انشال من المفضلة.";
      }
      if (!selected) {
        await apiRequest("/favorites/" + encodeURIComponent(provider.id), "DELETE");
        favorites.update(list.filter(item => item.id !== provider.id || item.type !== "provider"));
        return "انشال من المفضلة.";
      }

      const saved = await apiRequest("/favorites", "POST", {
        id: provider.id, type: "provider", name: provider.name
      });
      favorites.update([...list, saved]);
      return "انضاف للمفضلة.";
    });
  }

  function setCompared(id, selected) {
    return action.run(async () => {
      const saved = await apiRequest("/compare");
      const ids = [...new Set(saved.providerIds ?? [])];
      if (selected && !ids.includes(id) && ids.length >= 3) throw new Error("بتقدر تقارن بين ٣ مختصين بس.");

      const providerIds = selected ? [...new Set([...ids, id])] : ids.filter(value => value !== id);
      compare.update(await apiRequest("/compare", "PATCH", { providerIds }));
      return selected ? "انضاف للمقارنة." : "انشال من المقارنة.";
    });
  }

  function selectProvider(provider) {
    return action.run(async () => {
      await apiRequest("/draft", "PATCH", { providerId: provider.id });
      return "تم اختيار " + provider.name + " للطلب.";
    });
  }

  return { favorites, compare, action, isFavorite, isCompared, setFavorite, setCompared, selectProvider };
}

export function useProjectMenu() {
  const [menu, setMenu] = useState("");

  function toggleMenu(name) {
    setMenu(previous => previous === name ? "" : name);
  }

  function handleEscape(event) {
    if (event.key !== "Escape" || !menu) return;
    event.currentTarget.querySelector('[aria-controls="' + menu + '"]')?.focus();
    setMenu("");
  }

  return { menu, toggleMenu, handleEscape };
}

export function useProfessionals() {
  const filters = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(filters.get("q") ?? "");
  const [specialty, setSpecialty] = useState(filters.get("specialty") ?? "");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const providers = useMockApi("/providers");
  const actions = useProviderActions();
  const all = providers.data ?? [];
  const term = query.trim().toLowerCase();

  const choices = field => [...new Set(all.map(provider => provider[field]).filter(Boolean))];

  const visible = all.filter(provider => {
    const haystack = [provider.name, provider.specialty, provider.city, provider.description, ...(provider.skills ?? [])];
    return haystack.join(" ").toLowerCase().includes(term)
      && (!specialty || provider.specialty?.includes(specialty))
      && (!city || provider.city === city)
      && (!type || provider.type === type);
  });

  function resetFilters() {
    setQuery("");
    setSpecialty("");
    setCity("");
    setType("");
  }

  return {
    providers, actions, visible, query, setQuery, specialty, setSpecialty, city, setCity, type, setType,
    choices, resetFilters, hasFilters: Boolean(query || specialty || city || type)
  };
}
