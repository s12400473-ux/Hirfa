import { useEffect, useState } from "react";

export const apiBase = new URL(
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:3000",
  window.location.origin
).href.replace(/\/$/, "");

export function apiImage(path) {
  if (!path) return undefined;
  const imagePath = path.startsWith("/images/") ? path.slice(1) : path;
  return new URL(imagePath, apiBase + "/").href;
}

export function useMockApi(path) {
  const [request, setRequest] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return;
    let active = true;

    async function load() {
      try {
        const response = await fetch(apiBase + path);
        if (response.status === 404) {
          throw new Error("العنصر المطلوب غير موجود.");
        }
        if (!response.ok) {
          throw new Error("ما قدرنا نحمّل البيانات.");
        }
        const data = await response.json();
        if (active) {
          setRequest({ path, attempt, data });
        }
      } catch (error) {
        if (active) {
          const message = error instanceof TypeError
            ? "ما قدرنا نحمّل البيانات."
            : error.message;
          setRequest({ path, attempt, error: message });
        }
      }
    }

    load();
    return () => {
      // إذا انتقلنا لخدمة ثانية، نتجاهل نتيجة الطلب السابق.
      active = false;
    };
  }, [path, attempt]);

  const current = request && request.path === path && request.attempt === attempt ? request : null;
  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(path) && !current,
    retry: () => setAttempt(previous => previous + 1)
  };
}

export function arabicNumber(number) {
  const digits = "٠١٢٣٤٥٦٧٨٩";
  const text = String(number);
  let result = "";
  for (let i = 0; i < text.length; i++) {
    result += digits[Number(text[i])];
  }
  return result;
}

export function detailLink(serviceId) {
  return "service-details.html#" + serviceId;
}

export function serviceMatches(service, query, homeSearch = false) {
  const labels = homeSearch
    ? service.city + " " + service.categoryLabel
    : service.categoryLabel + " " + service.city;
  const text = service.name + " " + service.description + " " + labels;
  return text.includes(query.trim());
}

export function useMenu() {
  const [menu, setMenu] = useState("");

  function toggleMenu(name) {
    setMenu(previous => previous === name ? "" : name);
  }

  function handleEscape(event) {
    if (event.key === "Escape" && menu !== "") {
      const button = document.querySelector('[aria-controls="' + menu + '"]');
      setMenu("");
      button?.focus();
    }
  }

  return { menu, setMenu, toggleMenu, handleEscape };
}

export function useServicesPage() {
  const { menu, setMenu, toggleMenu, handleEscape } = useMenu();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [city, setCity] = useState("");

  const serviceRequest = useMockApi("/services");
  const cityRequest = useMockApi("/cities");
  const categoryRequest = useMockApi("/categories?type=service");
  const services = serviceRequest.data ?? [];
  const cityOptions = [{ value: "", label: "كل المدن" }];
  for (const item of cityRequest.data ?? []) {
    cityOptions.push({ value: item.name, label: item.name });
  }

  const categories = [{ value: "all", label: "الكل" }];
  for (const item of categoryRequest.data ?? []) {
    categories.push({ value: item.value, label: item.filterLabel ?? item.name });
  }

  function selectCity(value) {
    setCity(value);
    setMenu("");
    document.getElementById("city-choice")?.focus();
  }

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setCity("");
    setMenu("");
    document.getElementById("searchInput")?.focus();
  }

  const matches = [];
  for (const service of services) {
    const sameCategory = category === "all" || service.category === category;
    const sameCity = city === "" || service.city === city;
    if (sameCategory && sameCity && serviceMatches(service, query)) {
      matches.push(service);
    }
  }

  function updateQuery(event) {
    setQuery(event.target.value);
  }

  function preventSearchSubmit(event) {
    event.preventDefault();
  }

  const hasFilters = Boolean(query.trim() || city || category !== "all");

  return {
    serviceRequest, cityRequest, categoryRequest, services, matches, categories, cityOptions,
    query, updateQuery, preventSearchSubmit, category, setCategory, city, selectCity,
    menu, toggleMenu, handleEscape, resetFilters, hasFilters
  };
}
