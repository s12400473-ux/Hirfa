import logo from "./assets/hirfa-logo.png";
import { ApiStatus } from "./Services.jsx";
import { apiImage, groups, lineTotal, money, signOut, useMenu, useProjectCart } from "./project-cart.js";

export const primaryButton = "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-2.5 " +
  "font-semibold text-white hover:bg-on-secondary-container disabled:cursor-not-allowed disabled:opacity-50";
export const quietButton = "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-surface-container-high px-3 py-2 " +
  "text-label-md text-primary hover:bg-surface-container-highest disabled:cursor-not-allowed disabled:opacity-50";

export function Icon({ name }) {
  return <span className="material-symbols-outlined text-[20px]!" dir="ltr" aria-hidden="true">{name}</span>;
}

export function ProjectProgress({ label, percent }) {
  return (
    <progress aria-label={label} value={percent} max="100"
      className="h-2 w-full appearance-none overflow-hidden rounded-full bg-surface-container-high
        [&::-webkit-progress-bar]:bg-surface-container-high [&::-webkit-progress-value]:bg-secondary
        [&::-moz-progress-bar]:bg-secondary" />
  );
}

export function ActionMessage({ action }) {
  return (
    <>
      {action.error && <p className="rounded-lg bg-error-container p-3 text-on-error-container" role="alert">{action.error}</p>}
      {action.notice && <p className="rounded-lg bg-surface-container-high p-3 text-primary" role="status">{action.notice}</p>}
    </>
  );
}

export function ProjectLayout({ section, children }) {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const accountButtonClass = "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 px-3 " +
    "text-label-md whitespace-nowrap hover:bg-white/10";
  return (
    <div className="project-responsive-layout flex min-h-screen flex-col bg-surface font-page text-on-surface antialiased" onKeyDown={handleEscape}>
      <header className="sticky top-0 z-50 print:hidden bg-primary-container text-surface shadow-sm">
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
      <style>{`
        @media (max-width: 767px) {
          .project-pages-main { padding: 1rem; min-width: 0; }
          .project-pages-main > .grid { grid-template-columns: minmax(0, 1fr) !important; }
          .project-pages-main .grid.grid-cols-3, .project-pages-main fieldset.grid-cols-2, .project-pages-main dl.grid-cols-2 { grid-template-columns: minmax(0, 1fr) !important; }
          .project-pages-main article.grid { grid-template-columns: minmax(0, 1fr) !important; }
          .project-pages-main article.grid > div:last-child { justify-content: flex-start; }
          .project-pages-main table { width: 100%; table-layout: fixed; }
          .project-pages-main th, .project-pages-main td { padding: .5rem; overflow-wrap: anywhere; }
          .project-pages-main input, .project-pages-main select, .project-pages-main textarea { max-width: 100%; min-width: 0; }
          .project-responsive-layout header > div { height: auto !important; min-height: 4rem; padding: .75rem 1rem; flex-wrap: wrap; }
          .project-responsive-layout header nav { flex-wrap: wrap; gap: .25rem !important; }
          .project-responsive-layout header nav a, .project-responsive-layout header nav button { padding-inline: .35rem !important; }
          .project-responsive-layout header > div > div:last-child { flex-wrap: wrap; }
          .project-responsive-layout footer > div { padding-inline: 1rem; flex-wrap: wrap; justify-content: center; }
          .project-pages-main .mb-8.flex.items-start.justify-between { flex-wrap: wrap; gap: .75rem; }
        }
      `}</style>
      <main className="project-pages-main mx-auto w-full max-w-7xl flex-1 px-gutter py-8 print:max-w-none print:p-0" id="main">
        <nav className="mb-5 flex items-center gap-2 text-body-sm text-on-surface-variant print:hidden" aria-label="مسار الصفحة">
          <a className="hover:text-secondary" href="index.html">الرئيسية</a>
          <Icon name="chevron_left" />
          <span aria-current="page">{section}</span>
        </nav>
        {children}
      </main>
      <footer className="w-full print:hidden bg-surface-container-low shadow-[0_-1px_8px_rgba(23,43,77,0.03)] py-space-xl">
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

export function PageIntro({ title, description, children }) {
  return (
    <div className="mb-8 flex items-start justify-between gap-6">
      <div>
        <h1 className="text-headline-xl text-primary">{title}</h1>
        {description && <p className="mt-1 text-body-md text-on-surface-variant">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function Stepper({ label, value, onChange, disabled }) {
  return (
    <div className="space-y-1">
      <span className="block text-label-sm text-on-surface-variant">{label}</span>
      <div className="flex items-center rounded-lg bg-surface-container-low">
        <button type="button" className={quietButton} aria-label={"تقليل " + label} disabled={disabled || value <= 1} onClick={() => onChange(-1)}>−</button>
        <span className="min-w-10 px-2 text-center font-semibold" aria-live="polite">{value}</span>
        <button type="button" className={quietButton} aria-label={"زيادة " + label} disabled={disabled || value >= 999} onClick={() => onChange(1)}>+</button>
      </div>
    </div>
  );
}

function CartLine({ item, page, icon }) {
  const src = apiImage(page.imageFor(item));
  const price = lineTotal(item);
  const disabled = page.action.pending;
  return (
    <article className="grid grid-cols-[1fr_auto] items-center gap-5 rounded-xl bg-surface-container-lowest p-4 shadow-sm">
      <div className="flex min-w-0 gap-4">
        <div className="flex h-22 w-25 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-container-high text-primary">
          {src ? <img className="h-full w-full object-cover" src={src} alt="" /> : <Icon name={icon} />}
        </div>
        <div>
          <h3 className="text-label-lg text-primary">{item.name}</h3>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            {price === null ? "يحتاج تسعير" : money(item.unitPrice) + (item.type === "equipment" ? " / يوم" : " / وحدة")}
          </p>
          <button type="button" disabled={disabled} className="mt-1 cursor-pointer text-label-sm text-secondary hover:underline disabled:opacity-50"
            aria-label={"حذف " + item.name} onClick={() => page.removeLine(item)}>حذف البند</button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Stepper label="الكمية" value={item.quantity ?? 1} disabled={disabled}
          onChange={amount => page.changeLine(item, "quantity", amount)} />
        {item.type === "equipment" && (
          <Stepper label="الأيام" value={item.days ?? 1} disabled={disabled}
            onChange={amount => page.changeLine(item, "days", amount)} />
        )}
        {price !== null && <strong className="min-w-20 text-end text-primary">{money(price)}</strong>}
      </div>
    </article>
  );
}

export default function ProjectCart() {
  const page = useProjectCart();
  return (
    <ProjectLayout section="سلة المشروع">
      <PageIntro title="سلة المشروع الشاملة" description="راجع منتجاتك ومعداتك وخدماتك، واحفظها كمشروع لمتابعته.">
        <a className={quietButton} href="my-space.html"><Icon name="folder_shared" /> مساحتي</a>
      </PageIntro>
      <ApiStatus request={page.cart} label="السلة" />
      <div className="my-3"><ActionMessage action={page.action} /></div>
      {page.cart.data && !page.entries.length && (
        <section className="rounded-xl bg-surface-container p-8 text-center">
          <h2 className="mb-3 text-headline-sm text-primary">السلة فارغة</h2>
          <button type="button" className={primaryButton} onClick={page.loadExample} disabled={page.action.pending}>تحميل مثال للسلة</button>
        </section>
      )}
      {page.entries.length > 0 && (
        <div className="grid grid-cols-[2.1fr_1fr] items-start gap-6">
          <div className="space-y-5">
            {groups.map(group => {
              const items = page.entries.filter(item => item.type === group.type);
              if (!items.length) return null;
              return (
                <section key={group.type} className="rounded-xl bg-surface-container p-5">
                  <h2 className="mb-4 flex items-center gap-2 text-headline-sm text-primary"><Icon name={group.icon} />{group.title}</h2>
                  <div className="space-y-3">{items.map(item => <CartLine key={item.id} item={item} page={page} icon={group.icon} />)}</div>
                </section>
              );
            })}
          </div>
          <aside className="sticky top-22 rounded-xl bg-surface-container p-5">
            <h2 className="flex items-center gap-2 text-headline-sm text-primary"><Icon name="calculate" /> ملخص خطة المشروع</h2>
            <dl className="my-4 space-y-3">
              <div className="flex justify-between"><dt>عدد البنود</dt><dd>{page.count}</dd></div>
              {page.summary.unpriced > 0 && (
                <div className="flex justify-between text-secondary"><dt>بنود تحتاج تسعير</dt><dd>{page.summary.unpriced}</dd></div>
              )}
              <div className="flex items-center justify-between rounded-lg bg-surface-container-lowest p-3">
                <dt>مجموع البنود المسعّرة</dt>
                <dd data-testid="cart-total" className="text-headline-sm text-primary" dir="rtl">{money(page.summary.total)}</dd>
              </div>
            </dl>
            <form noValidate className="space-y-3" onSubmit={page.saveProject}>
              <label className="block text-label-lg text-primary" htmlFor="cart-project-title">اسم المشروع</label>
              <input id="cart-project-title" className="w-full rounded-lg border border-outline-variant bg-white p-2.5"
                value={page.title} onChange={event => page.setTitle(event.target.value)} />
              <button disabled={page.action.pending} className={primaryButton + " w-full"} type="submit">حفظ كمشروع جديد</button>
            </form>
          </aside>
        </div>
      )}
    </ProjectLayout>
  );
}
