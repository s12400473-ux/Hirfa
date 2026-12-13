import { apiRequest, useMockApi, useProviderActions } from "./professionals.js";

export { apiImage, providerLink } from "./professionals.js";

export function useCompare() {
  const providers = useMockApi("/providers");
  const services = useMockApi("/services");
  const actions = useProviderActions();
  const ids = [...new Set(actions.compare.data?.providerIds ?? [])].slice(0, 3);
  const selected = ids.map(id => providers.data?.find(provider => provider.id === id)).filter(Boolean);

  function loadExample() {
    return actions.action.run(async () => {
      const list = providers.data ?? [];
      if (list.length < 2) throw new Error("بدك مختصّين على الأقل للمقارنة.");
      const providerIds = list.slice(0, 3).map(provider => provider.id);
      actions.compare.update(await apiRequest("/compare", "PATCH", { providerIds }));
      return "انضاف المختصون للمقارنة.";
    });
  }

  function pricesFor(provider) {
    return (services.data ?? []).filter(service => provider.serviceIds?.includes(service.id));
  }

  return { providers, services, actions, selected, loadExample, pricesFor };
}
