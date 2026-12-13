import logo from "./assets/hirfa-logo.png";
import { apiImage, providerLink, useProjectMenu, useProfessionals } from "./professionals.js";

export const buttonClass = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 py-2 " +
  "text-label-md font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";
export const mainButton = buttonClass + " bg-secondary text-white hover:bg-on-secondary-container";
export const lightButton = buttonClass + " bg-surface-container-high text-primary hover:bg-surface-container-highest";
const fieldClass = "w-full min-w-0 rounded-lg border border-outline-variant/60 bg-white px-3 py-2.5 text-body-md";

export function Icon({ name }) {
  return <span className="material-symbols-outlined shrink-0 text-[20px]!" dir="ltr" aria-hidden="true">{name}</span>;
}

export function HalaLayout({ active, children }) {
  const { menu, toggleMenu, handleEscape } = useProjectMenu();

  return (
    <div className="flex min-h-screen flex-col bg-surface font-page text-on-surface" onKeyDown={handleEscape}>
      <a href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-60 focus:rounded focus:bg-white focus:p-2">
        تجاوز إلى المحتوى
      </a>
      <header className="relative z-50 bg-primary-container text-surface shadow-sm lg:sticky lg:top-0">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 lg:h-16 lg:flex-row lg:px-gutter lg:py-0">
          <div className="flex min-w-0 flex-col items-center gap-2 lg:flex-row lg:gap-5">
            <a className="shrink-0" href="index.html">
              <img
                src={logo}
                width="805"
                height="338"
                className="h-10 w-auto max-w-[110px] object-contain"
                alt="حِرفة HIRFA، الرئيسية"
              />
            </a>
            <nav className="flex flex-wrap items-center justify-center gap-1 lg:gap-4" aria-label="التنقّل الرئيسي">
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="services.html"
              >
                الخدمات
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white
                  aria-[current=page]:font-bold aria-[current=page]:text-white"
                aria-current={active === "directory" ? "page" : undefined}
                href="professionals.html"
              >
                المهنيون والورش
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="products.html"
              >
                المنتجات
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="equipment.html"
              >
                المعدات
              </a>
              <div className="relative">
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-label-md
                    text-tertiary-fixed-dim hover:text-white"
                  data-menu-button=""
                  aria-expanded={menu === "project-tools"}
                  aria-controls="project-tools"
                  onClick={() => toggleMenu("project-tools")}
                >
                  أدوات مشروعي
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true" dir="ltr">
                    expand_more
                  </span>
                </button>
                <div
                  id="project-tools"
                  className={"mt-2 w-48 lg:absolute lg:start-0 lg:top-full lg:z-50 rounded-lg bg-surface-container p-2 " +
                    "text-primary shadow-lg" + (menu === "project-tools" ? "" : " hidden")}
                >
                  <a
                    className="block rounded px-3 py-2 text-label-md hover:bg-current/5"
                    href="inspiration.html"
                  >
                    الإلهام والمعارض
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="customize.html">
                    التخصيص والتفصيل
                  </a>
                  <a
                    className="block rounded px-3 py-2 text-label-md hover:bg-current/5"
                    href="space-planner.html"
                  >
                    تخطيط المساحة
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="budget.html">
                    الميزانية والتقدير
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="request.html">
                    تجهيز الطلب
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5"
                    aria-current={active === "compare" ? "page" : undefined} href="compare.html">
                    المقارنة
                  </a>
                </div>
              </div>
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              className="flex min-h-10 items-center gap-1 rounded-lg bg-white/10 px-2.5 text-label-md
                hover:bg-white/20"
              href="my-space.html"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true" dir="ltr">
                folder_shared
              </span>
              <span>مساحتي</span>
            </a>
            <a
              className="flex min-h-10 items-center rounded-lg px-2 text-tertiary-fixed-dim hover:text-white"
              href="project-cart.html"
              aria-label="سلة المشروع"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true" dir="ltr">
                shopping_bag
              </span>
            </a>
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-gutter lg:py-10">
        {children}
      </main>
      <footer className="w-full bg-surface-container-low shadow-[0_-1px_8px_rgba(23,43,77,0.03)] py-space-xl">
        <div
          className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-space-md px-4 lg:flex-row lg:px-gutter"
        >
          <div className="flex items-center gap-space-md">
            <span className="font-headline-sm text-headline-sm text-primary font-bold">حِرفة</span>
          </div>
          <div className="flex items-center gap-space-lg flex-wrap justify-center">
            <a
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="services.html"
            >
              الخدمات
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="professionals.html"
            >
              الورش والحرفيون
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="budget.html"
            >
              دليل الأسعار
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
              href="request.html"
            >
              تقديم طلب
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function ResourceStatus({ resource, loadingText, errorMessage }) {
  if (resource.loading && loadingText) return <p className="text-body-sm" role="status">{loadingText}</p>;
  if (!resource.error) return null;
  return (
    <div className="rounded-lg bg-surface-container p-4">
      <p className="text-secondary" role="alert">{errorMessage ?? resource.error}</p>
      <button className={lightButton + " mt-2"} type="button" onClick={resource.retry}>جرّب مرة ثانية</button>
    </div>
  );
}

export function ActionNotice({ action }) {
  return (
    <>
      {action.error && <p className="my-3 rounded-lg bg-error-container p-3 text-on-error-container" role="alert">{action.error}</p>}
      {action.message && <p className="my-3 rounded-lg bg-surface-container-high p-3 text-primary" role="status">{action.message}</p>}
    </>
  );
}

export function ProviderActions({ provider, state }) {
  const favorite = state.isFavorite(provider.id);
  const compared = state.isCompared(provider.id);
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className={lightButton} aria-pressed={favorite}
        disabled={state.action.pending || !state.favorites.data} onClick={() => state.setFavorite(provider, !favorite)}>
        <Icon name={favorite ? "favorite" : "favorite_border"} />
        {favorite ? "إزالة من المفضلة" : "حفظ بالمفضلة"}
      </button>
      <button type="button" className={lightButton} aria-pressed={compared}
        disabled={state.action.pending || !state.compare.data} onClick={() => state.setCompared(provider.id, !compared)}>
        {compared ? "إزالة من المقارنة" : "أضف للمقارنة"}
      </button>
    </div>
  );
}

function Filter({ name, label, all, options, value, onChange }) {
  return (
    <div className="text-label-md">
      <label className="block" htmlFor={name}>{label}</label>
      <select id={name} className={fieldClass + " mt-1"} value={value} onChange={event => onChange(event.target.value)}>
        <option value="">{all}</option>
        {value && !options.includes(value) && <option value={value}>{value}</option>}
        {options.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}

function ProviderCard({ provider, actions }) {
  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-xl bg-surface-container p-4 shadow-sm">
      <div className="flex items-start gap-3">
        {provider.imagePath && <img className="h-15 w-15 shrink-0 rounded-xl object-cover" src={apiImage(provider.imagePath)} alt="" />}
        <div>
          <p className="text-label-sm text-secondary">{provider.specialty} · {provider.type}</p>
          <h2 className="text-headline-sm text-primary">{provider.name}</h2>
          <p className="flex items-center gap-1 text-body-sm text-on-surface-variant"><Icon name="location_on" />{provider.city}</p>
        </div>
      </div>
      <p className="flex-1 text-body-sm text-on-surface-variant">{provider.description}</p>
      {provider.gallery?.length > 0 && (
        <div className="grid grid-cols-3 gap-2" aria-label="صور من الأعمال">
          {provider.gallery.slice(0, 3).map((path, index) => (
            <img key={path} className="h-20 w-full rounded-lg object-cover" src={apiImage(path)}
              alt={"عمل " + (index + 1) + " من " + provider.name} loading="lazy" />
          ))}
        </div>
      )}
      <ProviderActions provider={provider} state={actions} />
      <a className={mainButton + " self-start"} href={providerLink(provider.id)}>عرض الملف <Icon name="arrow_back" /></a>
    </article>
  );
}

export default function Professionals() {
  const view = useProfessionals();
  const count = view.actions.compare.data?.providerIds?.length ?? 0;
  return (
    <HalaLayout active="directory">
      <div className="mb-5 flex flex-col items-start justify-between gap-3 lg:flex-row">
        <div>
          <h1 className="text-headline-lg text-primary lg:text-headline-xl">المهنيون والورش</h1>
          <p className="text-body-md text-on-surface-variant">دور على مختص حسب المدينة ونوع الشغل.</p>
        </div>
        <a href="compare.html" className={mainButton}>المقارنة ({count} من ٣)</a>
      </div>
      <form className="grid grid-cols-1 gap-3 rounded-xl bg-surface-container p-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]"
        role="search" onSubmit={event => event.preventDefault()}>
        <label className="block text-label-md">
          ابحث عن مختص
          <input type="search" className={fieldClass + " mt-1"} placeholder="اسم الورشة أو التخصص"
            value={view.query} onChange={event => view.setQuery(event.target.value)} />
        </label>
        <Filter name="specialty" label="التخصص" all="كل التخصصات" options={view.choices("specialty")} value={view.specialty} onChange={view.setSpecialty} />
        <Filter name="city" label="المدينة" all="كل المدن" options={view.choices("city")} value={view.city} onChange={view.setCity} />
        <Filter name="type" label="نوع الجهة" all="الكل" options={view.choices("type")} value={view.type} onChange={view.setType} />
      </form>
      <div className="my-4 flex flex-wrap items-center justify-between gap-3">
        {view.providers.data && <p className="text-body-sm" role="status">عدد النتائج: {view.visible.length}</p>}
        {view.hasFilters && <button type="button" className={lightButton} onClick={view.resetFilters}>مسح الفلاتر</button>}
      </div>
      <ResourceStatus resource={view.providers} loadingText="لحظة، بنحمّل الدليل…" errorMessage="الدليل مش متاح هلا." />
      <ResourceStatus resource={view.actions.favorites} errorMessage="المفضلة مش متاحة هلا." />
      <ResourceStatus resource={view.actions.compare} errorMessage="المقارنة مش متاحة هلا." />
      <ActionNotice action={view.actions.action} />
      {view.providers.data && !view.visible.length && (
        <p className="rounded-lg bg-surface-container p-4 text-body-md">ما لقينا مختصين بهالفلاتر. جرّب تغيّر البحث.</p>
      )}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3" id="provider-list">
        {view.visible.map(provider => <ProviderCard key={provider.id} provider={provider} actions={view.actions} />)}
      </div>
    </HalaLayout>
  );
}
