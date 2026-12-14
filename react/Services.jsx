import logo from "../hirfa-logo.png";
import { arabicNumber, detailLink, apiImage, sortOptions, useServicesPage } from "../js/services.js";

export function ApiStatus({ request, label, errorMessage }) {
  if (request.loading) {
    return <p className="text-body-md text-on-surface-variant" role="status">جارٍ تحميل {label}…</p>;
  }
  if (request.error) {
    return (
      <div className="rounded-lg bg-surface-container px-4 py-3 text-body-md">
        <p className="text-secondary" role="alert">{errorMessage ?? request.error}</p>
        <button type="button" className="mt-2 cursor-pointer rounded-lg bg-primary px-3 py-2 text-label-md text-white"
          onClick={request.retry}>
          حاول مرة ثانية
        </button>
      </div>
    );
  }
  return null;
}

function CategoryButton({ category, selected, onSelect }) {
  return (
    <button
      className="cursor-pointer rounded-full bg-surface-container-high px-3 py-1.5 text-label-md text-primary
        hover:bg-surface-variant aria-pressed:bg-primary aria-pressed:text-white"
      data-category={category.value}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(category.value)}
    >
      {category.label}
    </button>
  );
}

function ChoiceMenu({ name, icon, options, value, open, onToggle, onSelect }) {
  let selectedLabel = options[0].label;
  const optionsList = [];
  for (const option of options) {
    if (option.value === value) {
      selectedLabel = option.label;
    }
    optionsList.push(
      <label
        className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 hover:bg-surface-container-high"
        key={option.value}
      >
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={option.value === value}
          className="accent-primary-container"
          onChange={() => onSelect(option.value)}
        />
        {option.label}
      </label>
    );
  }

  return (
    <div className="relative min-w-0">
      <button
        id={name + "-choice"}
        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg bg-white px-3 py-2.5
          text-label-md text-primary"
        type="button"
        data-menu-button=""
        aria-expanded={open}
        aria-controls={name + "-choice-options"}
        onClick={onToggle}
      >
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]!" aria-hidden="true" dir="ltr">
            {icon}
          </span>
          <span data-choice-label="">
            {selectedLabel}
          </span>
        </span>
        <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">
          expand_more
        </span>
      </button>
      <div
        id={name + "-choice-options"}
        role="group"
        aria-label={selectedLabel}
        className={"absolute inset-x-0 top-full z-40 mt-1 max-h-64 overflow-y-auto rounded-lg border " +
          "border-outline-variant/50 bg-white p-2 text-label-md shadow-lg" + (open ? "" : " hidden")}
      >
        {optionsList}
      </div>
    </div>
  );
}

function ServiceCard({ service }) {
  return (
    <article
      className="service-card bg-surface-container shadow-sm hover:shadow-md transition-all duration-300 rounded-xl
        overflow-hidden flex flex-col group"
    >
      <div className="relative h-56 w-full overflow-hidden bg-surface-container-high">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={apiImage(service.imagePath)}
          alt={service.imageAlt}
        />
        <div
          className="absolute top-space-sm right-space-sm bg-primary/85 backdrop-blur text-on-primary font-label-sm
            text-label-sm px-space-sm py-0.5 rounded-full"
        >
          {service.categoryLabel}
        </div>
        <div
          className="absolute bottom-space-sm right-space-sm bg-surface-container-lowest/90 backdrop-blur
            text-on-surface font-label-sm text-label-sm px-space-xs py-0.5 rounded flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]! text-secondary" aria-hidden="true" dir="ltr">
            location_on
          </span>
          <span>
            {service.city}
          </span>
        </div>
      </div>
      <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-secondary font-bold">
              {service.skill}
            </span>
          </div>
          <h2
            className="font-headline-sm text-headline-sm text-primary font-bold group-hover:text-secondary
              transition-colors"
          >
            {service.name}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
            {service.description}
          </p>
        </div>
        <div className="pt-space-sm flex items-center justify-between gap-space-sm">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant">التقدير المبدئي</span>
            <span className="font-label-lg text-label-lg text-primary font-bold">
              {service.priceLabel}
            </span>
          </div>
          <a
            className="inline-flex items-center gap-space-xs bg-secondary text-on-secondary px-space-md py-2
              rounded-lg font-label-md text-label-md hover:bg-on-secondary-fixed-variant transition-colors
              shadow-sm"
            href={detailLink(service.id)}
            aria-label={"تفاصيل الخدمة: " + service.name}
          >
            <span>تفاصيل الخدمة</span>
            <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">
              arrow_back
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function Services() {
  const {
    serviceRequest, cityRequest, categoryRequest, services, matches, categories, cityOptions,
    query, updateQuery, preventSearchSubmit, category, setCategory, city, selectCity, sort, selectSort,
    menu, toggleMenu, handleEscape, resetFilters, hasFilters
  } = useServicesPage();

  const cards = [];
  for (const service of matches) {
    cards.push(<ServiceCard key={service.id} service={service} />);
  }

  const categoryButtons = [];
  for (const item of categories) {
    categoryButtons.push(
      <CategoryButton key={item.value} category={item} selected={category === item.value} onSelect={setCategory} />
    );
  }

  return (
    <div
      className="flex min-h-screen flex-col bg-surface font-page text-on-surface antialiased"
      onKeyDown={handleEscape}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-60 focus:rounded
          focus:bg-white focus:p-2"
      >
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
                className="rounded px-2 py-1 text-label-md font-bold text-white hover:text-white"
                aria-current="page"
                href="services.html"
              >
                الخدمات
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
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
                  className={"mt-2 w-48 rounded-lg bg-surface-container p-2 lg:absolute lg:start-0 lg:top-full lg:z-50 " +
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
      <main className="w-full bg-surface min-h-[calc(100vh-140px)] flex-1" id="main">
        <div className="flex flex-col w-full">
          <div className="relative overflow-hidden bg-primary-container text-surface px-4 py-space-xl lg:px-gutter">
            <div
              className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-secondary/15 blur-3xl
                pointer-events-none"
            ></div>
            <div
              className="absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-surface-container-highest/10
                blur-2xl pointer-events-none"
            ></div>
            <div
              className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-space-lg
                sm:flex-row sm:items-end"
            >
              <div className="flex flex-col gap-space-xs max-w-2xl">
                <div className="flex items-center gap-space-xs text-secondary-container">
                  <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">
                    handyman
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">
                    كتالوج الورش والخدمات المتخصصة
                  </span>
                </div>
                <h1 className="text-headline-lg font-bold text-surface lg:text-headline-xl">
                  استكشف الخدمات
                </h1>
                <p className="font-body-lg text-body-lg text-tertiary-fixed-dim">
                  تصفّح خدمات التصنيع والترميم والتصميم، واستكشف خيارات الحرفيين والورش.
                </p>
              </div>
              <div
                className="flex shrink-0 items-center gap-space-md bg-surface-container-lowest/10 backdrop-blur px-space-md
                  py-space-sm rounded-xl"
              >
                <div className="flex flex-col items-center">
                  <span className="font-headline-sm text-headline-sm text-surface font-bold">
                    {serviceRequest.data ? arabicNumber(services.length) : "…"}
                  </span>
                  <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                    خدمات في الدليل
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-20 mx-auto -mt-8 w-full max-w-7xl px-4 lg:px-gutter">
            <div
              className="bg-surface-container-low shadow-xl rounded-xl p-4 sm:p-space-lg flex flex-col
                gap-space-md"
            >
              <form
                id="catalog-search"
                role="search"
                className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.15fr]"
                onSubmit={preventSearchSubmit}
              >
                <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white px-3 py-2 sm:col-span-2 lg:col-span-1">
                  <span
                    className="material-symbols-outlined text-[24px]! text-outline"
                    aria-hidden="true"
                    dir="ltr"
                  >
                    search
                  </span>
                  <input
                    className="w-full min-w-0 bg-transparent text-body-md"
                    id="searchInput"
                    type="text"
                    aria-label="ابحث عن خدمة"
                    placeholder="ابحث عن خدمة أو خامة"
                    value={query}
                    onChange={updateQuery}
                  />
                </div>
                <ChoiceMenu name="city" icon="location_on"
                  options={cityOptions} value={city} open={menu === "city-choice-options"}
                  onToggle={() => toggleMenu("city-choice-options")} onSelect={selectCity} />
                <ChoiceMenu name="sort" icon="sort"
                  options={sortOptions} value={sort} open={menu === "sort-choice-options"}
                  onToggle={() => toggleMenu("sort-choice-options")} onSelect={selectSort} />
              </form>
              <ApiStatus request={cityRequest} label="المدن" />
              <ApiStatus request={categoryRequest} label="تصنيفات الخدمات" />
              <div className="flex flex-wrap items-center gap-space-xs pt-space-xs overflow-x-auto pb-1">
                {categoryButtons}
              </div>
              <div className="flex items-center justify-between pt-space-xs text-on-surface-variant">
                <div className="flex items-center gap-space-xs">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  <span className="font-label-md text-label-md text-on-surface" id="resultsCount" role="status">
                    {serviceRequest.data ? "عدد الخدمات: " + arabicNumber(cards.length) : ""}
                  </span>
                </div>
                {hasFilters && (
                  <button
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary
                      hover:text-on-secondary-container transition-colors"
                    id="resetFiltersBtn"
                    type="button"
                    onClick={resetFilters}
                  >
                    <span className="material-symbols-outlined text-[16px]!" aria-hidden="true" dir="ltr">
                      restart_alt
                    </span>
                    <span>مسح الفلاتر</span>
                  </button>
                )}
              </div>
              {(sort === "price-asc" || sort === "price-desc") && (
                <p id="price-notice" className="text-body-sm text-on-surface-variant">
                  الترتيب حسب الرقم الظاهر. وحدات التقدير تختلف والخدمات التي تحتاج تسعيراً تظهر في النهاية.
                </p>
              )}
            </div>
          </div>
          <section className="mx-auto w-full max-w-7xl px-4 py-space-xl lg:px-gutter">
            <ApiStatus request={serviceRequest} label="الخدمات" />
            <div className="grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-3" id="servicesGrid">
              {cards}
            </div>
            {serviceRequest.data && cards.length === 0 && (
              <div
                className="flex flex-col items-center justify-center text-center py-space-xl px-gutter bg-surface-container
                  rounded-xl"
                id="noResultsState"
              >
                <div
                  className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant
                    mb-space-md"
                >
                  <span className="material-symbols-outlined text-[36px]!" aria-hidden="true" dir="ltr">
                    filter_alt_off
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold mb-space-xs">
                  لم نجد أي خدمة تطابق خيارات البحث
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-space-lg">
                  جرب توسيع دائرة البحث بالمدينة، أو إزالة الكلمات المحددة، أو اختيار تصنيف حرفي أشمل للوصول إلى الحرفيين المناسبين.
                </p>
                <button
                  className="inline-flex items-center gap-space-xs bg-primary text-on-primary px-space-lg py-2.5 rounded-lg
                    font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm"
                  id="clearFiltersAction"
                  type="button"
                  onClick={resetFilters}
                >
                  <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">refresh</span>
                  <span>إعادة ضبط الفلاتر</span>
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
      <footer className="w-full bg-surface-container-low shadow-[0_-1px_8px_rgba(23,43,77,0.03)] py-space-xl">
        <div
          className="max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md"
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

export default Services;
