import logo from "./assets/hirfa-logo.png";
import { ApiStatus } from "./Services.jsx";
import {
  arabicNumber, detailLink, apiImage, useEstimate,
  useServiceDetailsPage
} from "./service-details.js";

const guideTitles = [
  { title: "شو بتشمل الخدمة؟", icon: "checklist_rtl", subtitle: "بنود التنفيذ حسب مواصفات الطلب" },
  { title: "شو لازم تجهّز؟", icon: "assignment_turned_in", subtitle: "معلومات تساعدك على تجهيز طلبك" },
  { title: "شو بيأثر على التكلفة؟", icon: "payments", subtitle: "عوامل تقدير التكلفة" },
  { title: "شو خارج نطاق الخدمة؟" }
];

function GuideSection({ id, guide, items }) {
  const points = [];

  for (let index = 0; index < items.length; index++) {
    points.push(
      <li key={index} className={guide.subtitle ? "rounded-lg bg-surface-container-low p-space-md text-body-sm text-on-surface-variant" : ""}>
        {items[index]}
      </li>
    );
  }

  return (
    <section className="rounded-xl bg-surface-container p-space-lg shadow-sm">
      <h3 className="flex items-center gap-2 text-headline-sm text-primary">
        {guide.icon && (
          <span className="material-symbols-outlined text-[20px]!" aria-hidden="true" dir="ltr">{guide.icon}</span>
        )}
        {guide.title}
      </h3>
      <div id={id}>
        {guide.subtitle && (
          <p className="mb-space-md text-body-sm text-on-surface-variant">{guide.subtitle}</p>
        )}
        <ul className={guide.subtitle ? "grid grid-cols-1 gap-space-md lg:grid-cols-2" : "mt-2 list-disc space-y-1 ps-6 text-body-sm text-on-surface-variant"}>
          {points}
        </ul>
      </div>
    </section>
  );
}

const stepIcons = ["straighten", "forest", "format_paint", "local_shipping"];
const preparationIcons = ["info", "tune", "upload_file"];
const preparationColors = ["text-secondary", "text-primary", "text-on-surface-variant"];
const costBarStyles = ["bg-secondary w-4/5", "bg-primary w-3/5", "bg-secondary w-2/5", "bg-primary w-4/5"];

function TableGuides({ guide }) {
  const stepCards = [];
  for (let index = 0; index < guide.steps.length; index++) {
    const item = guide.steps[index];
    stepCards.push(
      <div key={index} className="flex items-start gap-space-sm bg-surface-container-low p-space-md rounded-lg">
        <span
          className="material-symbols-outlined text-secondary text-[20px]! mt-0.5 shrink-0"
          aria-hidden="true"
          dir="ltr"
        >
          {stepIcons[index] ?? "check"}
        </span>
        <div>
          <h4 className="font-label-lg text-label-lg text-primary font-semibold">
            {item.title}
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    );
  }

  const preparationCards = [];
  for (let index = 0; index < guide.preparationCards.length; index++) {
    const item = guide.preparationCards[index];
    preparationCards.push(
      <div key={index} className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between">
        <div>
          <span
            className="w-7 h-7 rounded-full bg-surface text-primary font-bold font-label-sm text-label-sm
              inline-flex items-center justify-center mb-space-xs shadow-xs"
          >
            {arabicNumber(index + 1)}
          </span>
          <h4 className="font-label-lg text-label-lg text-primary font-semibold">
            {item.title}
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>
        <div
          className={"mt-space-sm pt-space-xs font-label-sm text-label-sm flex items-center gap-1 font-medium " +
            (preparationColors[index] ?? "text-on-surface-variant")}
        >
          <span className="material-symbols-outlined text-[16px]!" aria-hidden="true" dir="ltr">
            {preparationIcons[index] ?? "info"}
          </span>
          {item.note}
        </div>
      </div>
    );
  }

  const costCards = [];
  for (let index = 0; index < guide.costCards.length; index++) {
    const item = guide.costCards[index];
    costCards.push(
      <div key={index} className="bg-surface-container-low p-space-sm rounded-lg flex flex-col gap-1">
        <span className="font-label-sm text-label-sm text-on-surface-variant">{item.title}</span>
        <span className="font-label-lg text-label-lg text-primary font-bold">{item.value}</span>
        <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden mt-1">
          <div className={"h-full rounded-full " + (costBarStyles[index] ?? "bg-primary w-3/5")}></div>
        </div>
        <span className="text-[11px] text-on-surface-variant">{item.note}</span>
      </div>
    );
  }

  return (
    <>
      <div className="bg-surface-container rounded-xl p-4 lg:p-space-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-space-sm mb-space-md">
          <div
            className="w-10 h-10 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]!" aria-hidden="true" dir="ltr">
              checklist_rtl
            </span>
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
              شو بتشمل الخدمة؟
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              خطوات الشغل من أول زيارة للتسليم.
            </p>
          </div>
        </div>
        <div id="guide-srv-01-1">
          <div className="grid grid-cols-1 gap-space-md lg:grid-cols-2">
            {stepCards}
          </div>
        </div>
      </div>
      <div className="bg-surface-container rounded-xl p-4 lg:p-space-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-space-sm mb-space-md">
          <div
            className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]!" aria-hidden="true" dir="ltr">
              assignment_turned_in
            </span>
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
              شو لازم تجهّز؟
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              المعلومات اللي بتحتاج تجهّزها قبل الطلب.
            </p>
          </div>
        </div>
        <div id="guide-srv-01-2">
          <div className="grid grid-cols-1 gap-space-md lg:grid-cols-3">
            {preparationCards}
          </div>
        </div>
      </div>
      <div className="bg-surface-container rounded-xl p-4 lg:p-space-lg shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-space-sm mb-space-md">
          <div
            className="w-10 h-10 rounded-lg bg-surface-container-highest text-primary flex items-center
              justify-center shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]!" aria-hidden="true" dir="ltr">
              payments
            </span>
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
              شو بيأثر على التكلفة؟
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              الأشياء اللي بتغيّر السعر.
            </p>
          </div>
        </div>
        <div id="guide-srv-01-3">
          <div className="grid grid-cols-1 gap-space-sm lg:grid-cols-4 mb-space-md">
            {costCards}
          </div>
          <div
            className="bg-surface-container-high/80 rounded-lg p-space-md flex items-center gap-space-sm
              text-primary"
          >
            <span
              className="material-symbols-outlined text-secondary text-[24px]! shrink-0"
              aria-hidden="true"
              dir="ltr"
            >
              verified_user
            </span>
            <p className="font-body-sm text-body-sm leading-relaxed">
              السعر النهائي بيعتمد على المقاسات ونوع الخشب.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function TableGallery({ gallery }) {
  return (
    <div className="grid grid-cols-1 gap-space-sm lg:grid-cols-3">
      <div
        className="relative group lg:col-span-2 overflow-hidden rounded-lg aspect-[16/10] bg-surface-container-high"
      >
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={apiImage(gallery[1])}
          alt="نجار يعمل على طاولة خشبية"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-primary-container/80 via-transparent to-transparent
            opacity-80 group-hover:opacity-90 transition-opacity"
        ></div>
        <div className="absolute bottom-3 right-3 text-on-primary">
          <p className="font-label-md text-label-md font-bold">طاولة اجتماعات من السنديان الصلب</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-space-sm lg:flex lg:flex-col">
        <div className="relative group overflow-hidden rounded-lg aspect-square bg-surface-container-high">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={apiImage(gallery[2])}
            alt="عروق خشب الجوز"
          />
          <div
            className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent opacity-0
              group-hover:opacity-100 transition-opacity"
          ></div>
          <div
            className="absolute bottom-2 right-2 text-on-primary opacity-0 group-hover:opacity-100
              transition-opacity"
          >
            <span className="font-label-sm text-label-sm">عروق جوز طبيعي مقطوع ربعياً</span>
          </div>
        </div>
        <div className="relative group overflow-hidden rounded-lg aspect-square bg-surface-container-high">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={apiImage(gallery[3])}
            alt="طاولة خشبية بقاعدة معدنية"
          />
          <div
            className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex
              items-center justify-center"
          >
            <span
              className="bg-surface text-primary px-space-sm py-1 rounded font-label-sm text-label-sm font-semibold
                flex items-center gap-1 shadow-md"
            >
              <span className="material-symbols-outlined text-[16px]!" aria-hidden="true" dir="ltr">
                photo_library
              </span>
              {arabicNumber(gallery.length) + " صور للمشروع"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Estimate({ service, openMenu, onToggleMenu }) {
  const { favorite, toggleFavorite, shareId, linkId, shareUrl } = useEstimate(service.id);

  return (
    <div className="flex min-w-0 flex-col gap-space-lg lg:col-span-4 lg:sticky lg:top-20">
      <div className="bg-surface-container rounded-xl p-4 lg:p-space-lg shadow-md flex flex-col gap-space-md">
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
              السعر التقريبي
            </span>
            <div className="flex items-baseline gap-1 mt-0.5 text-headline-md font-bold text-primary">
              {service.detailPrice ?? service.priceLabel}
            </div>
          </div>
          <div className="bg-secondary/10 text-secondary p-2 rounded-lg" title="تقدير التكلفة">
            <span className="material-symbols-outlined text-[24px]!" aria-hidden="true" dir="ltr">
              payments
            </span>
          </div>
        </div>
        <div
          className="bg-surface-container-low p-space-sm rounded-lg text-on-surface-variant font-body-sm
            text-body-sm leading-normal"
        >
          السعر بيتغيّر حسب المقاسات والمواد.
        </div>
        <div className="space-y-space-xs pt-space-xs">
          <div className="flex items-center justify-between text-body-sm font-body-sm">
            <span className="text-on-surface-variant flex items-center gap-1">مراجعة المواصفات</span>
            <span className="font-semibold text-primary">قبل التنفيذ</span>
          </div>
          <div className="flex items-center justify-between text-body-sm font-body-sm">
            <span className="text-on-surface-variant flex items-center gap-1">التقدير الأولي</span>
            <span className="font-semibold text-primary">حسب الطلب</span>
          </div>
        </div>
        <div className="flex flex-col gap-space-sm pt-space-xs">
          <div className="grid grid-cols-2 gap-space-sm">
            <button
              className="py-2.5 px-space-sm bg-surface-container-high hover:bg-surface-container-highest
                text-primary rounded-lg font-label-md text-label-md font-semibold transition-colors flex
                items-center justify-center gap-1.5 cursor-pointer"
              type="button"
              aria-pressed={favorite}
              data-favorite=""
              onClick={toggleFavorite}
            >
              <span
                className="material-symbols-outlined text-[18px]! text-secondary"
                data-favorite-icon=""
                aria-hidden="true"
                dir="ltr"
              >
                {favorite ? "favorite" : "favorite_border"}
              </span>
              <span data-favorite-label="">
                {favorite ? "مفضّلة لهذه الزيارة" : "أضف للمفضلة"}
              </span>
            </button>
            <button
              className="py-2.5 px-space-sm bg-surface-container-high hover:bg-surface-container-highest
                text-primary rounded-lg font-label-md text-label-md font-semibold transition-colors flex
                items-center justify-center gap-1.5 cursor-pointer"
              type="button"
              data-menu-button=""
              aria-expanded={openMenu === shareId}
              aria-controls={shareId}
              onClick={() => onToggleMenu(shareId)}
            >
              <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">
                share
              </span>
              <span>مشاركة</span>
            </button>
          </div>
          <div
            id={shareId}
            className={"rounded-lg bg-surface-container-low p-2" + (openMenu === shareId ? "" : " hidden")}
          >
            <label className="block text-label-sm" htmlFor={linkId}>انسخ رابط الخدمة</label>
            <input
              id={linkId}
              type="text"
              className="mt-1 w-full rounded bg-white px-2 py-1 text-label-sm"
              dir="ltr"
              readOnly
              value={shareUrl}
            />
            <a data-share-anchor="" href={detailLink(service.id)} className="hidden">رابط الخدمة</a>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailArticle({ service, openMenu, onToggleMenu }) {
  const guideSections = [];
  const guideItems = [service.included, service.preparation, service.costFactors, service.excluded];
  const showTableGallery = service.id === "srv-01" && service.gallery?.length >= 4;

  let firstGuide = 0;
  if (service.tableGuide) {
    guideSections.push(<TableGuides key="table-guides" guide={service.tableGuide} />);
    firstGuide = 3;
  }
  for (let i = firstGuide; i < guideTitles.length; i++) {
    const id = "guide-" + service.id + "-" + (i + 1);
    guideSections.push(<GuideSection key={id} id={id} guide={guideTitles[i]} items={guideItems[i] ?? []} />);
  }

  return (
    <article
      className="max-w-7xl mx-auto w-full px-4 py-space-md lg:px-gutter lg:scroll-mt-16"
      id={service.id}
    >
      <nav
        className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-space-lg
          select-none flex-wrap"
        aria-label="مسار الصفحة"
      >
        <a className="hover:text-primary transition-colors flex items-center gap-1" href="index.html">
          <span className="material-symbols-outlined text-[16px]!" aria-hidden="true" dir="ltr">
            home
          </span>
          <span>الرئيسية</span>
        </a>
        <span className="material-symbols-outlined text-[14px]! text-outline" aria-hidden="true" dir="ltr">
          chevron_left
        </span>
        <a className="hover:text-primary transition-colors" href="services.html">الخدمات</a>
        <span className="material-symbols-outlined text-[14px]! text-outline" aria-hidden="true" dir="ltr">
          chevron_left
        </span>
        <span className="text-primary font-semibold">
          {service.detailName ?? service.name}
        </span>
      </nav>
      <div className="grid grid-cols-1 items-start gap-space-md lg:grid-cols-12 lg:gap-gutter-lg">
        <div className="flex min-w-0 flex-col gap-space-lg lg:col-span-8 lg:gap-space-xl">
          <div
            className="bg-surface-container rounded-xl p-4 lg:p-space-lg shadow-sm flex flex-col gap-space-lg min-w-0"
          >
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-sm mb-space-xs flex-wrap">
                <span
                  className="bg-secondary/10 text-secondary px-space-sm py-1 rounded font-label-sm text-label-sm
                    font-semibold inline-flex items-center gap-1"
                >
                  {service.categoryLabel}
                </span>
                <span
                  className="bg-surface-container-high text-on-surface-variant px-space-sm py-1 rounded
                    font-label-sm text-label-sm"
                >
                  {"كود الخدمة: " + service.id}
                </span>
                <span
                  className="bg-primary/5 text-primary px-space-sm py-1 rounded font-label-sm text-label-sm
                    font-medium"
                >
                  {service.city}
                </span>
              </div>
              <h1 className="text-headline-md text-primary tracking-tight lg:text-headline-lg">
                {service.detailName ?? service.name}
              </h1>
              <p className="font-body-lg text-body-md text-on-surface-variant leading-relaxed lg:text-body-lg">
                {service.detailSummary ?? service.description}
              </p>
            </div>
            {showTableGallery ? <TableGallery gallery={service.gallery} /> : (
              <div className="overflow-hidden rounded-lg bg-surface-container-high">
                <img className="aspect-[16/10] w-full object-cover" src={apiImage(service.imagePath)} alt={service.imageAlt} />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-space-md min-w-0">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                دليل تفصيل الخدمة
              </h2>
            </div>
            <div className="space-y-space-md">
              {guideSections}
            </div>
          </div>
        </div>
        <Estimate service={service} openMenu={openMenu} onToggleMenu={onToggleMenu} />
      </div>
    </article>
  );
}

function ServiceDetails({ serviceId }) {
  const { menu, toggleMenu, handleEscape, detailRequest, service } = useServiceDetailsPage(serviceId);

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
        {service ? (
          <DetailArticle key={service.id} service={service}
            openMenu={menu} onToggleMenu={toggleMenu} />
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-space-lg lg:px-gutter">
            <ApiStatus request={detailRequest} label="تفاصيل الخدمة" errorMessage="تفاصيل الخدمة مش متاحة هلا." />
          </div>
        )}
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

export default ServiceDetails;