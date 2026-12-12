import { useState } from "react";
import { detailLink, useMenu, useMockApi } from "./services.js";

export { arabicNumber, detailLink, apiImage } from "./services.js";

export function useServiceDetailsPage(serviceId) {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const detailRequest = useMockApi("/services/" + encodeURIComponent(serviceId || "srv-01"));
  const service = detailRequest.data;

  return { menu, toggleMenu, handleEscape, detailRequest, service };
}

export function useEstimate(serviceId) {
  const [favorite, setFavorite] = useState(false);
  const shareId = "share-" + serviceId;
  const linkId = "link-" + serviceId;
  const shareUrl = new URL(detailLink(serviceId), window.location.href).href;

  function toggleFavorite() {
    setFavorite(previous => !previous);
  }

  return { favorite, toggleFavorite, shareId, linkId, shareUrl };
}
