import logo from "../hirfa-logo.png";
import { ApiStatus } from "./Services.jsx";
import { apiImage, groups, lineTotal, money, signOut, useMenu, useProjectCart } from "../js/project-cart.js";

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
    <div className="flex min-h-screen flex-col bg-surface font-page text-on-surface antialiased" onKeyDown={handleEscape}>
      <header className="relative z-50 bg-primary-container text-surface shadow-sm lg:sticky lg:top-0 print:hidden">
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
            <button className={accountButtonClass} type="button" onClick={signOut}>
              تسجيل الخروج
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-8 lg:px-gutter print:max-w-none print:p-0" id="main">
        <nav className="mb-5 flex items-center gap-2 text-body-sm text-on-surface-variant print:hidden" aria-label="مسار الصفحة">
          <a className="hover:text-secondary" href="index.html">الرئيسية</a>
          <Icon name="chevron_left" />
          <span aria-current="page">{section}</span>
        </nav>
        {children}
      </main>
      <footer className="w-full print:hidden bg-surface-container-low shadow-[0_-1px_8px_rgba(23,43,77,0.03)] py-space-xl">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-space-md px-4 lg:flex-row lg:px-gutter"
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
    <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:gap-6">
      <div>
        <h1 className="text-headline-lg text-primary lg:text-headline-xl">{title}</h1>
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
        <button type="button" className={quietButton + " min-h-10 min-w-10"} aria-label={"تقليل " + label} disabled={disabled || value <= 1} onClick={() => onChange(-1)}>−</button>
        <span className="min-w-10 px-2 text-center font-semibold" aria-live="polite">{value}</span>
        <button type="button" className={quietButton + " min-h-10 min-w-10"} aria-label={"زيادة " + label} disabled={disabled || value >= 999} onClick={() => onChange(1)}>+</button>
      </div>
    </div>
  );
}

function CartLine({ item, page, icon }) {
  const src = apiImage(page.imageFor(item));
  const price = lineTotal(item);
  const disabled = page.action.pending;
  return (
    <article className="grid grid-cols-1 items-center gap-3 rounded-xl bg-surface-container-lowest p-4 shadow-sm sm:gap-5 xl:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 gap-4">
        <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-container-high text-primary sm:h-22 sm:w-25">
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
      <div className="flex flex-wrap items-center gap-3 xl:justify-end">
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
          <button type="button" className={primaryButton} onClick={page.loadExample} disabled={page.action.pending}>أضف عناصر مقترحة</button>
        </section>
      )}
      {page.entries.length > 0 && (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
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
          <aside className="rounded-xl bg-surface-container p-5 lg:sticky lg:top-22">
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
