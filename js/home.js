import { useState } from "react";
import { arabicNumber, detailLink, serviceMatches, useMenu, useMockApi } from "./services.js";
import { clearSignedInUser } from "./login.js";

export { detailLink };

const defaultQuickLinks = [
  {
    "id": "services",
    "title": "أحتاج خدمة",
    "href": "services.html"
  },
  {
    "id": "providers",
    "title": "أبحث عن مختص",
    "href": "professionals.html"
  },
  {
    "id": "products",
    "title": "أشتري منتجاً",
    "href": "products.html"
  },
  {
    "id": "equipment",
    "title": "أستأجر معدات",
    "href": "equipment.html"
  },
  {
    "id": "customization",
    "title": "أصمّم طلباً",
    "href": "customize.html"
  },
  {
    "id": "plan",
    "title": "أجهّز مساحتي",
    "href": "space-planner.html",
    "displayTitle": "أجهّز مشروعاً"
  }
];

export function signOut() {
  clearSignedInUser();
  window.location.replace("login.html");
}

export function useHomePage() {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(null);
  const serviceRequest = useMockApi("/services");
  const homeRequest = useMockApi("/home");
  const services = serviceRequest.data ?? [];
  const home = homeRequest.data;

  function updateQuery(event) {
    setQuery(event.target.value);
  }

  function handleSearch(event) {
    event.preventDefault();
    setSearched(query.trim());
  }

  function selectSuggestion(term) {
    setQuery(term);
    setSearched(term);
  }

  const results = [];
  let resultText = "اكتب اسم الخدمة أو جزء منه.";
  if (searched) {
    for (const service of services) {
      if (serviceMatches(service, searched, true)) {
        results.push(service);
      }
    }
    resultText = results.length === 0
      ? "ما لقينا خدمات مطابقة. جرّب كلمة أقصر."
      : "عدد الخدمات: " + arabicNumber(results.length);
  }

  const quickLinks = {};
  for (const link of defaultQuickLinks) {
    const saved = home?.quickLinks?.find(item => item.id === link.id);
    quickLinks[link.id] = saved ?? link;
  }

  return {
    query, updateQuery, searched, home, homeRequest, serviceRequest, handleSearch, selectSuggestion,
    results, resultText, quickLinks, menu, toggleMenu, handleEscape
  };
}
