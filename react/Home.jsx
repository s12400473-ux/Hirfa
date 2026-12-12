import logo from "./assets/hirfa-logo.png";
import { detailLink, signOut, useHomePage } from "./home.js";
import { ApiStatus } from "./Services.jsx";

function HomeResult({ service }) {
  return (
    <a
      href={detailLink(service.id)}
      className="rounded-lg bg-surface-container p-4 text-label-lg text-primary hover:text-secondary"
    >
      {service.name}
      <span className="mt-1 block text-body-sm text-on-surface-variant">
        {service.city}
      </span>
    </a>
  );
}

function Home() {
  const accountButtonClass = "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 " +
    "px-3 text-label-md whitespace-nowrap hover:bg-white/10";
  const {
    query, updateQuery, searched, home, homeRequest, serviceRequest, handleSearch, selectSuggestion,
    results, resultText, quickLinks, menu, toggleMenu, handleEscape
  } = useHomePage();

  const resultCards = [];
  for (const service of results) {
    resultCards.push(<HomeResult key={service.id} service={service} />);
  }

  const suggestions = [];
  for (const term of home?.suggestedSearches ?? []) {
    suggestions.push(
      <button key={term} type="button" data-search-term={term}
        className="font-label-sm text-label-sm px-space-sm py-0.5 rounded bg-surface-container-high
          hover:bg-surface-variant transition-colors text-on-surface cursor-pointer"
        onClick={() => selectSuggestion(term)}>
        {home.suggestedSearchLabels?.[term] ?? term}
      </button>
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
      <header className="sticky top-0 z-50 bg-primary-container text-surface shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-gutter">
          <div className="flex min-w-0 items-center gap-5">
            <a className="shrink-0" href="index.html">
              <img
                src={logo}
                width="805"
                height="338"
                className="h-10 w-auto max-w-[110px] object-contain"
                alt="حِرفة HIRFA، الرئيسية"
              />
            </a>
            <nav className="flex items-center gap-4" aria-label="التنقّل الرئيسي">
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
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
                  className={"absolute start-0 top-full z-50 mt-2 w-48 rounded-lg bg-surface-container p-2 " +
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
            <button className={accountButtonClass} type="button" onClick={signOut}>
              تسجيل الخروج
            </button>
          </div>
        </div>
      </header>
      <main className="w-full bg-surface min-h-[calc(100vh-140px)] flex-1" id="main">
        <div className="flex flex-col w-full">
          <section className="w-full bg-surface-container-low/60 relative overflow-hidden py-space-xl">
            <div
              className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl
                pointer-events-none"
            ></div>
            <div
              className="absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-primary-fixed/20 blur-3xl
                pointer-events-none"
            ></div>
            <div className="max-w-7xl mx-auto px-gutter relative z-10 flex flex-col items-center text-center">
              <div
                className="inline-flex items-center gap-space-xs bg-secondary/10 px-space-md py-space-xs
                  rounded-full mb-space-md shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm text-secondary font-bold">
                  بوابة الصنائع والحلول اليدوية المتخصصة
                </span>
              </div>
              <h1
                className="font-headline-xl text-headline-xl text-primary font-bold
                  tracking-tight mb-space-sm"
              >
                ببالك شغلة؟ إلها أهلها.
              </h1>
              <p
                className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-space-xl leading-relaxed"
              >
                منصتك للوصول لأفضل الحِرفيين والورش، وتجهيز متطلبات مشروعك خطوة بخطوة.
              </p>
              <div className="w-full max-w-3xl bg-surface-container rounded-xl p-space-xs shadow-md">
                <form
                  className="flex items-center gap-space-xs"
                  id="home-search"
                  role="search"
                  onSubmit={handleSearch}
                >
                  <div
                    className="flex items-center gap-space-sm flex-1 w-full px-space-md py-space-sm
                      bg-surface-container-lowest rounded-lg"
                  >
                    <span
                      className="material-symbols-outlined text-outline text-[24px]!"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      search
                    </span>
                    <input
                      className="w-full bg-transparent font-body-md text-body-md text-on-surface
                        placeholder:text-outline focus:outline-none"
                      placeholder="ابحث عن خدمة أو خامة..."
                      type="text"
                      id="home-query"
                      aria-label="ابحث عن خدمة"
                      value={query}
                      onChange={updateQuery}
                    />
                  </div>
                  <button
                    className="px-space-xl py-space-sm bg-secondary
                      hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg
                      rounded-lg transition-colors flex items-center justify-center gap-space-xs shadow-sm
                      cursor-pointer whitespace-nowrap"
                    type="submit"
                  >
                    <span>ابحث</span>
                    <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">
                      arrow_back
                    </span>
                  </button>
                </form>
              </div>
              <div
                className="flex flex-wrap items-center justify-center gap-space-md mt-space-md
                  text-on-surface-variant"
              >
                <span className="font-label-sm text-label-sm text-outline">اقتراحات للبحث:</span>
                {suggestions}
                <ApiStatus request={homeRequest} label="اقتراحات البحث" />
              </div>
            </div>
          </section>
          {searched !== null && (
            <section
              id="home-results"
              className="mx-auto w-full max-w-7xl px-gutter pt-space-xl"
              aria-labelledby="home-results-heading"
            >
              <h2 id="home-results-heading" className="text-headline-md text-primary">نتائج البحث</h2>
              <p id="home-count" className="mt-1 text-body-sm text-on-surface-variant" role="status">
                {serviceRequest.data ? resultText : ""}
              </p>
              <div id="home-list" className="mt-3 grid grid-cols-3 gap-3">
                <ApiStatus request={serviceRequest} label="الخدمات" />
                {resultCards}
              </div>
              <a
                className="mt-4 inline-block rounded bg-secondary px-3 py-1.5 text-label-md text-white"
                href="services.html"
              >
                كل الخدمات ←
              </a>
            </section>
          )}
          <section className="max-w-7xl mx-auto px-gutter w-full py-space-xl">
            <div className="flex items-center justify-between mb-space-lg">
              <div className="flex items-center gap-space-sm">
                <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
                <h2 className="font-headline-md text-headline-md text-primary font-bold">
                  بوابات الوصول السريع
                </h2>
              </div>
              <span
                className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider"
              >
                مسارات الحِرفة المتكاملة
              </span>
            </div>
            <div className="grid grid-cols-3 gap-space-lg">
              {quickLinks.services && (
                <a
                  className="group bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md
                    transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
                  href={quickLinks.services.href}
                >
                  <div className="flex items-start justify-between gap-space-md mb-space-md">
                    <div
                      className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center
                        text-primary group-hover:bg-primary group-hover:text-surface transition-colors
                        shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[26px]!" aria-hidden="true" dir="ltr">
                        handyman
                      </span>
                    </div>
                    <span
                      className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5
                        rounded"
                    >
                      ٠١
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-headline-sm text-headline-sm text-primary mb-space-xs
                        group-hover:text-secondary transition-colors"
                    >
                      {quickLinks.services.displayTitle ?? quickLinks.services.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      طلب أعمال نجارة، دهان، سباكة، وحدادة محددة مع تسعير واضح ومضمون.
                    </p>
                  </div>
                  <div
                    className="mt-space-md pt-space-sm flex items-center justify-between text-secondary font-label-md
                      text-label-md"
                  >
                    <span>استعراض الخدمات</span>
                    <span
                      className="material-symbols-outlined text-[18px]! transition-transform
                        group-hover:-translate-x-1"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      arrow_back
                    </span>
                  </div>
                </a>
              )}
              {quickLinks.providers && (
                <a
                  className="group bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md
                    transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
                  href={quickLinks.providers.href}
                >
                  <div className="flex items-start justify-between gap-space-md mb-space-md">
                    <div
                      className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center
                        text-primary group-hover:bg-primary group-hover:text-surface transition-colors
                        shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[26px]!" aria-hidden="true" dir="ltr">
                        engineering
                      </span>
                    </div>
                    <span
                      className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5
                        rounded"
                    >
                      ٠٢
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-headline-sm text-headline-sm text-primary mb-space-xs
                        group-hover:text-secondary transition-colors"
                    >
                      {quickLinks.providers.displayTitle ?? quickLinks.providers.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      تواصل مباشر مع معلمين مستقلين، فنيين محليين، وورش تصنيع محلية رائدة.
                    </p>
                  </div>
                  <div
                    className="mt-space-md pt-space-sm flex items-center justify-between text-secondary font-label-md
                      text-label-md"
                  >
                    <span>دليل المختصين</span>
                    <span
                      className="material-symbols-outlined text-[18px]! transition-transform
                        group-hover:-translate-x-1"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      arrow_back
                    </span>
                  </div>
                </a>
              )}
              {quickLinks.products && (
                <a
                  className="group bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md
                    transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
                  href={quickLinks.products.href}
                >
                  <div className="flex items-start justify-between gap-space-md mb-space-md">
                    <div
                      className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center
                        text-primary group-hover:bg-primary group-hover:text-surface transition-colors
                        shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[26px]!" aria-hidden="true" dir="ltr">
                        chair
                      </span>
                    </div>
                    <span
                      className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5
                        rounded"
                    >
                      ٠٣
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-headline-sm text-headline-sm text-primary mb-space-xs
                        group-hover:text-secondary transition-colors"
                    >
                      {quickLinks.products.displayTitle ?? quickLinks.products.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      قطع خشبية، أثاث صلب، وخامات حِرفية مشغولة يدوياً جاهزة للتسليم.
                    </p>
                  </div>
                  <div
                    className="mt-space-md pt-space-sm flex items-center justify-between text-secondary font-label-md
                      text-label-md"
                  >
                    <span>متجر الحرف</span>
                    <span
                      className="material-symbols-outlined text-[18px]! transition-transform
                        group-hover:-translate-x-1"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      arrow_back
                    </span>
                  </div>
                </a>
              )}
              {quickLinks.equipment && (
                <a
                  className="group bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md
                    transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
                  href={quickLinks.equipment.href}
                >
                  <div className="flex items-start justify-between gap-space-md mb-space-md">
                    <div
                      className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center
                        text-primary group-hover:bg-primary group-hover:text-surface transition-colors
                        shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[26px]!" aria-hidden="true" dir="ltr">
                        precision_manufacturing
                      </span>
                    </div>
                    <span
                      className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5
                        rounded"
                    >
                      ٠٤
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-headline-sm text-headline-sm text-primary mb-space-xs
                        group-hover:text-secondary transition-colors"
                    >
                      {quickLinks.equipment.displayTitle ?? quickLinks.equipment.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      آلات احترافية، أدوات قطع ونحت ثقيلة، ومعدات قياس للاستخدام المؤقت.
                    </p>
                  </div>
                  <div
                    className="mt-space-md pt-space-sm flex items-center justify-between text-secondary font-label-md
                      text-label-md"
                  >
                    <span>أسطول المعدات</span>
                    <span
                      className="material-symbols-outlined text-[18px]! transition-transform
                        group-hover:-translate-x-1"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      arrow_back
                    </span>
                  </div>
                </a>
              )}
              {quickLinks.customization && (
                <a
                  className="group bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md
                    transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
                  href={quickLinks.customization.href}
                >
                  <div className="flex items-start justify-between gap-space-md mb-space-md">
                    <div
                      className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center
                        text-primary group-hover:bg-primary group-hover:text-surface transition-colors
                        shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[26px]!" aria-hidden="true" dir="ltr">
                        square_foot
                      </span>
                    </div>
                    <span
                      className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5
                        rounded"
                    >
                      ٠٥
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-headline-sm text-headline-sm text-primary mb-space-xs
                        group-hover:text-secondary transition-colors"
                    >
                      {quickLinks.customization.displayTitle ?? quickLinks.customization.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      حدد قياساتك، نوع الخشب أو الحديد، وسلّم مواصفاتك لتنفيذ مخصص حسب رغبتك.
                    </p>
                  </div>
                  <div
                    className="mt-space-md pt-space-sm flex items-center justify-between text-secondary font-label-md
                      text-label-md"
                  >
                    <span>التفصيل والتخصيص</span>
                    <span
                      className="material-symbols-outlined text-[18px]! transition-transform
                        group-hover:-translate-x-1"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      arrow_back
                    </span>
                  </div>
                </a>
              )}
              {quickLinks.plan && (
                <a
                  className="group bg-surface-container rounded-xl p-space-lg shadow-sm hover:shadow-md
                    transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
                  href={quickLinks.plan.href}
                >
                  <div className="flex items-start justify-between gap-space-md mb-space-md">
                    <div
                      className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center
                        text-primary group-hover:bg-primary group-hover:text-surface transition-colors
                        shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[26px]!" aria-hidden="true" dir="ltr">
                        architecture
                      </span>
                    </div>
                    <span
                      className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5
                        rounded"
                    >
                      ٠٦
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-headline-sm text-headline-sm text-primary mb-space-xs
                        group-hover:text-secondary transition-colors"
                    >
                      {quickLinks.plan.displayTitle ?? quickLinks.plan.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      تخطيط مساحة متكامل، إدارة بنود التكلفة، وجدولة تسليم الورش ضمن ملف موحد.
                    </p>
                  </div>
                  <div
                    className="mt-space-md pt-space-sm flex items-center justify-between text-secondary font-label-md
                      text-label-md"
                  >
                    <span>مخطط المشاريع</span>
                    <span
                      className="material-symbols-outlined text-[18px]! transition-transform
                        group-hover:-translate-x-1"
                      aria-hidden="true"
                      dir="ltr"
                    >
                      arrow_back
                    </span>
                  </div>
                </a>
              )}
            </div>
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

export default Home;
