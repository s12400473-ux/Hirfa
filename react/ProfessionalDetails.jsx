import { ActionNotice, HalaLayout, Icon, ProviderActions, ResourceStatus, lightButton, mainButton } from "./Professionals.jsx";
import { apiImage, useProfessionalDetails } from "../js/professional-details.js";

export default function ProfessionalDetails() {
  const view = useProfessionalDetails();
  const provider = view.provider;
  const hero = provider?.imagePath;

  return (
    <HalaLayout>
      <nav className="mb-4 flex flex-wrap gap-3 text-body-sm" aria-label="مسار الصفحة">
        <a className="text-secondary hover:underline" href="professionals.html">المهنيون والورش</a>
        <Icon name="chevron_left" /> <span>ملف المختص</span>
      </nav>
      <ResourceStatus resource={view.profile} loadingText="بنحمّل ملف المختص…" />
      {view.profile.error && (
        <a href="professionals.html" className={lightButton + " mt-3"}>ارجع للدليل</a>
      )}
      {provider && (
        <>
          <section className="rounded-xl bg-primary-container p-5 text-surface lg:p-7">
            <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center">
              {hero && <img src={apiImage(hero)} className="aspect-square w-22 rounded-xl object-cover" alt="" />}
              <div>
                <p className="text-label-md text-secondary-fixed">{provider.type} · {provider.specialty}</p>
                <h1 className="text-headline-md lg:text-headline-xl">{provider.name}</h1>
                <p className="mt-1 flex items-center gap-1 text-body-sm"><Icon name="location_on" />{provider.city}</p>
              </div>
            </div>
          </section>
          <div className="mt-4 flex flex-wrap gap-2">
            <ProviderActions provider={provider} state={view.actions} />
            <button type="button" className={mainButton} disabled={view.actions.action.pending}
              onClick={() => view.actions.selectProvider(provider)}>اختيار للطلب</button>
            <a href="compare.html" className={lightButton}>افتح المقارنة</a>
          </div>
          <ResourceStatus resource={view.actions.favorites} errorMessage="المفضلة مش متاحة هلا." />
          <ResourceStatus resource={view.actions.compare} errorMessage="المقارنة مش متاحة هلا." />
          <ActionNotice action={view.actions.action} />

          <div className="mt-5 grid grid-cols-1 items-start gap-4 lg:grid-cols-[2fr_1fr]">
            <section className="min-w-0 rounded-xl bg-surface-container p-4 lg:p-5">
              <h2 className="mb-3 text-headline-md text-primary">نماذج من الأعمال</h2>
              {view.gallery.length ? (
                <>
                  <img className="aspect-[16/9] w-full rounded-lg object-cover"
                    src={apiImage(view.selectedImage ?? view.gallery[0])} alt={"صورة من أعمال " + provider.name} />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {view.gallery.map((path, index) => (
                      <button key={path} type="button" aria-label={"اعرض صورة " + (index + 1)}
                        aria-pressed={(view.selectedImage ?? view.gallery[0]) === path}
                        onClick={() => view.setSelectedImage(path)}
                        className="cursor-pointer overflow-hidden rounded-lg border-2 border-transparent aria-pressed:border-secondary">
                        <img src={apiImage(path)} alt="" className="h-12 w-15 object-cover lg:h-16 lg:w-22" />
                      </button>
                    ))}
                  </div>
                </>
              ) : <p className="text-body-sm">ما في صور أعمال لهذا المختص حاليًا.</p>}
            </section>
            <section className="rounded-xl bg-surface-container p-4 lg:p-5">
              <h2 className="text-headline-sm text-primary">عن المختص</h2>
              <p className="py-2 text-body-md">{provider.description}</p>
              <p className="flex items-center gap-1 text-body-sm"><Icon name="location_on" />{provider.city}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {(provider.skills ?? []).map(skill => <li key={skill} className="rounded-full bg-surface-container-high px-3 py-1 text-label-sm">{skill}</li>)}
              </ul>
            </section>
          </div>

          <section className="mt-5">
            <h2 className="mb-3 text-headline-md text-primary">الخدمات</h2>
            <ResourceStatus resource={view.services} loadingText="بنحمّل الخدمات…" errorMessage="قائمة الخدمات مش متاحة هلا." />
            {view.services.data && !view.jobs.length && <p className="text-body-sm">ما في خدمات مضافة لهذا المختص.</p>}
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {view.jobs.map(service => (
                <article key={service.id} className="rounded-xl bg-surface-container p-4">
                  <h3 className="text-headline-sm text-primary">{service.name}</h3>
                  <p className="mt-1 text-body-sm text-on-surface-variant">{service.description}</p>
                  <p className="mt-2 text-label-md text-secondary">{service.priceLabel ?? "حسب الطلب"}</p>
                </article>
              ))}
            </div>
          </section>
        </>
      )}
    </HalaLayout>
  );
}
