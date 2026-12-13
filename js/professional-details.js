import { useState } from "react";
import { apiImage, useMockApi, useProviderActions } from "./professionals.js";

export { apiImage };

export function useProfessionalDetails() {
  const id = new URLSearchParams(window.location.search).get("id") || "pro-01";
  const profile = useMockApi("/providers/" + encodeURIComponent(id));
  const services = useMockApi(profile.data ? "/services" : null);
  const actions = useProviderActions();
  const [selectedImage, setSelectedImage] = useState(null);
  const gallery = profile.data?.gallery ?? [];
  const jobs = (services.data ?? []).filter(service => profile.data?.serviceIds?.includes(service.id));

  return { profile, provider: profile.data, services, jobs, actions, gallery, selectedImage, setSelectedImage };
}
