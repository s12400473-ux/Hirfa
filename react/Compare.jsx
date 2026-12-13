import { ActionNotice, HalaLayout, Icon, ResourceStatus, lightButton, mainButton } from "./Professionals.jsx";
import { apiImage, providerLink, useCompare } from "../js/compare.js";

const layout = {
  1: "grid-cols-1",
  2: "grid-cols-1 lg:grid-cols-2",
  3: "grid-cols-1 lg:grid-cols-3"
};

function ComparisonCard({ provider, view }) {
  const prices = view.pricesFor(provider);
  let priceMessage = "ما في خدمات مضافة.";
  if (view.services.loading) priceMessage = "بنحمّل الأسعار…";
  if (view.services.error) priceMessage = "—";
  return (
    <article className="flex min-w-0 flex-col rounded-xl bg-surface-container p-4">
      <div className="mb-4 flex items-center gap-3">
        {provider.imagePath && <img className="h-14 w-14 shrink-0 rounded-lg object-cover" src={apiImage(provider.imagePath)} alt="" />}
        <div>
          <h2 className="text-headline-sm text-primary">{provider.name}</h2>
          <a className="text-label-md text-secondary hover:underline" href={providerLink(provider.id)}>عرض الملف</a>
        </div>
      </div>
      <dl className="flex-1 divide-y divide-outline-variant/55 rounded-lg bg-surface-container-low text-body-sm">
        <div className="flex justify-between gap-2 px-3 py-2"><dt>المدينة</dt><dd className="font-semibold">{provider.city}</dd></div>
        <div className="flex justify-between gap-2 px-3 py-2"><dt>التخصص</dt><dd className="font-semibold">{provider.specialty}</dd></div>
        <div className="flex justify-between gap-2 px-3 py-2"><dt>نوع الجهة</dt><dd className="font-semibold">{provider.type}</dd></div>
        <div className="px-3 py-2">
          <dt>الخدمات وأسعار الدليل</dt>
          <dd className="mt-1">
            {prices.length ? (
              <ul className="space-y-2">
                {prices.map(service => (
                  <li key={service.id}>
                    <span className="block">{service.name}</span>
                    <strong className="text-secondary">{service.priceLabel ?? "حسب الطلب"}</strong>
                  </li>
                ))}
              </ul>
            ) : <span>{priceMessage}</span>}
          </dd>
        </div>
      </dl>
      {provider.gallery?.length > 0 && (
        <img className="mt-3 aspect-[16/9] w-full rounded-lg object-cover" src={apiImage(provider.gallery[0])}
          alt={"من أعمال " + provider.name} />
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={mainButton} disabled={view.actions.action.pending}
          onClick={() => view.actions.selectProvider(provider)}>اختيار للطلب</button>
        <button type="button" className={lightButton} disabled={view.actions.action.pending}
          aria-label={"إزالة " + provider.name + " من المقارنة"} onClick={() => view.actions.setCompared(provider.id, false)}>إزالة</button>
      </div>
    </article>
  );
}

export default function Compare() {
  const view = useCompare();
  const count = view.selected.length;
  const ready = Boolean(view.providers.data && view.actions.compare.data);

  return (
    <HalaLayout active="compare">
      <div className="mb-6 flex flex-col items-start justify-between gap-3 lg:flex-row">
        <div>
          <h1 className="flex items-center gap-2 text-headline-lg text-primary lg:text-headline-xl"><Icon name="checklist_rtl" /> قارن واختار</h1>
          <p className="text-body-md text-on-surface-variant">قارن التخصص والموقع والخدمات بين مختصّين أو ثلاثة.</p>
        </div>
        <a href="professionals.html" className={lightButton}>ارجع للدليل</a>
      </div>
      <ResourceStatus resource={view.providers} loadingText="بنحمّل أسماء المختصين…" errorMessage="دليل المختصين مش متاح هلا." />
      <ResourceStatus resource={view.actions.compare} loadingText="بنحمّل المقارنة…" errorMessage="المقارنة مش متاحة هلا." />
      {count > 0 && view.services.error && (
        <ResourceStatus resource={view.services} errorMessage="أسعار الخدمات مش متاحة هلا." />
      )}
      <ActionNotice action={view.actions.action} />
      {ready && count === 0 && (
        <section className="rounded-xl bg-surface-container p-5">
          <h2 className="mb-2 text-headline-sm text-primary">قائمة المقارنة فارغة</h2>
          <p className="mb-3 text-body-sm">اختار مختصين من الدليل أو ابدأ بالمقترحين.</p>
          <button type="button" className={mainButton} disabled={view.actions.action.pending} onClick={view.loadExample}>قارن مختصين مقترحين</button>
        </section>
      )}
      {ready && count === 1 && <p className="mb-3 rounded-lg bg-secondary-fixed p-3 text-on-secondary-fixed-variant">أضف مختص ثاني عشان تقارن بينهم.</p>}
      {ready && count > 0 && (
        <>
          <div className={"grid gap-4 " + layout[count]}>
            {view.selected.map(provider => <ComparisonCard key={provider.id} provider={provider} view={view} />)}
          </div>
          <p className="mt-4 text-body-sm text-on-surface-variant">راجع وحدة السعر. السعر بالمتر بيختلف عن السعر بالساعة أو للقطعة.</p>
        </>
      )}
    </HalaLayout>
  );
}
