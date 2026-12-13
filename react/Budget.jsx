import { useBudget } from "../js/budget.js";
import logo from "../hirfa-logo.png";
import { signOut } from "../js/home.js";
import { useMenu } from "../js/services.js";

// صفحة الميزانية: كل تنسيقات Tailwind موجودة هنا داخل JSX.
export default function Budget() {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const accountButtonClass =
    "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 " +
    "px-3 text-label-md whitespace-nowrap hover:bg-white/10";

  const budget = useBudget();
  const money = (value) => Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });

  return (
    <div className="flex min-h-screen flex-col bg-surface" onKeyDown={handleEscape}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-60
          focus:rounded focus:bg-white focus:p-2"
      >
        تجاوز إلى المحتوى
      </a>

      <header className="relative z-50 bg-primary-container lg:sticky lg:top-0 text-surface shadow-sm">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3
            lg:h-16 lg:flex-row lg:px-gutter lg:py-0"
        >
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

            <nav
              className="flex flex-wrap items-center justify-center gap-1 lg:gap-4"
              aria-label="التنقّل الرئيسي"
            >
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
                  className={
                    "mt-2 w-48 lg:absolute lg:start-0 lg:top-full lg:z-50 rounded-lg bg-surface-container p-2 " +
                    "text-primary shadow-lg" +
                    (menu === "project-tools" ? "" : " hidden")
                  }
                >
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="inspiration.html">
                    الإلهام والمعارض
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="customize.html">
                    التخصيص والتفصيل
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="space-planner.html">
                    تخطيط المساحة
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="find-specialist.html">
                    دلّني على المختص
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="budget.html" aria-current="page">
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
              className="flex min-h-10 items-center gap-1 rounded-lg bg-white/10 px-2.5 text-label-md hover:bg-white/20"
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

      <main id="main" dir="rtl" className="flex-1 bg-[#E8E5DF] px-4 py-8 text-[#252A31] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* عنوان الأداة */}
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-[#172B4D] md:text-4xl">خطّط لميزانيتك</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">أدخل سقف ميزانيتك وأضف تكاليف المشروع، ثم تابع المجموع والمتبقي قبل حفظ الخطة.</p>
          </header>

          {/* سقف الميزانية وملخص الحساب */}
          <section className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-[#F2EEE7] p-5 shadow-sm">
              <label htmlFor="budget-limit" className="block text-sm font-semibold text-[#172B4D]">سقف الميزانية (₪)</label>
              <input id="budget-limit" type="number" min="0" step="0.01" value={budget.limit} onChange={(event) => budget.setLimit(event.target.value)} className="mt-3 w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-xl font-bold text-[#172B4D] outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="مثال: 3000" />
            </div>
            <div className="rounded-2xl bg-[#172B4D] p-5 text-white shadow-sm">
              <p className="text-sm text-white/70">إجمالي البنود الفعّالة</p>
              <p className="mt-3 text-3xl font-bold">{money(budget.total)} <span className="text-lg">₪</span></p>
              <p className="mt-2 text-xs text-white/70">يُحسب السعر × الكمية لكل بند فعّال.</p>
            </div>
            <div className={`rounded-2xl p-5 shadow-sm ${budget.exceeded ? "bg-red-100 text-red-800" : "bg-[#E4D3C3] text-[#172B4D]"}`}>
              <p className="text-sm font-semibold">{budget.exceeded ? "قيمة التجاوز" : "المبلغ المتبقي"}</p>
              <p className="mt-3 text-3xl font-bold">{money(Math.abs(budget.remaining))} <span className="text-lg">₪</span></p>
              <p className="mt-2 text-xs">{budget.exceeded ? "تجاوزت سقف الميزانية؛ راجع البنود." : "يمكنك إضافة بنود ضمن المبلغ المتبقي."}</p>
            </div>
          </section>

          {/* شريط يوضح نسبة استخدام الميزانية */}
          <section className="mb-6 rounded-2xl bg-[#F2EEE7] p-5 shadow-sm">
            <div className="mb-2 flex items-center justify-between text-sm font-semibold text-[#172B4D]">
              <span>نسبة استخدام الميزانية</span>
              <span>{budget.usage === null ? "—" : `${budget.usage}%`}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[#E4D3C3]">
              <div className={`h-full rounded-full transition-all ${budget.exceeded ? "bg-red-600" : "bg-[#C65B32]"}`} style={{ width: `${Math.min(100, budget.usage ?? 0)}%` }} />
            </div>
            {budget.limit === "0" && <p className="mt-2 text-xs text-slate-500">السقف صفر؛ أدخل ميزانية إذا كنت تريد حساب نسبة الاستخدام.</p>}
          </section>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.8fr)]">
            {/* قائمة البنود مع إمكانية تعديلها مباشرة */}
            <section className="rounded-3xl bg-[#F2EEE7] p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold text-[#172B4D]">بنود الميزانية</h2>
                  <p className="mt-1 text-sm text-slate-500">عدّل الاسم والكمية والسعر، أو عطّل البند الاختياري.</p>
                </div>
                <span className="rounded-full bg-[#E4D3C3] px-3 py-1 text-xs font-bold text-[#172B4D]">{budget.items.length} بند</span>
              </div>
              {budget.items.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-[#D5C5B5] p-8 text-center">
                  <p className="text-3xl" aria-hidden="true">🧾</p>
                  <h3 className="mt-3 font-bold text-[#172B4D]">لا توجد بنود بعد</h3>
                  <p className="mt-1 text-sm text-slate-500">ابدأ بإضافة أول بند من النموذج المجاور.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {budget.items.map((item) => (
                    <article key={item.id} className={`rounded-2xl border border-[#E4D3C3] bg-white p-4 ${item.enabled ? "" : "opacity-60"}`}>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.optional ? "bg-[#E4D3C3] text-[#172B4D]" : "bg-[#172B4D] text-white"}`}>{item.optional ? "اختياري" : "أساسي"}</span>
                        <div className="flex items-center gap-3">
                          {item.optional && <button type="button" onClick={() => budget.toggleItem(item.id)} aria-pressed={item.enabled} className="text-xs font-bold text-[#C65B32]">{item.enabled ? "تعطيل البند" : "تفعيل البند"}</button>}
                          <button type="button" onClick={() => budget.removeItem(item.id)} className="text-xs font-semibold text-red-700 hover:underline">حذف</button>
                        </div>
                      </div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600" htmlFor={`name-${item.id}`}>اسم البند</label>
                      <input id={`name-${item.id}`} value={item.name} onChange={(event) => budget.updateItem(item.id, "name", event.target.value)} className="mb-3 w-full rounded-lg border border-[#E4D3C3] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" />
                      <label className="mb-1 block text-xs font-semibold text-slate-600" htmlFor={`type-${item.id}`}>تصنيف البند</label>
                      <select id={`type-${item.id}`} value={item.optional ? "optional" : "essential"} onChange={(event) => budget.updateItem(item.id, "optional", event.target.value === "optional")} className="mb-3 w-full rounded-lg border border-[#E4D3C3] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]">
                        <option value="essential">أساسي</option>
                        <option value="optional">اختياري</option>
                      </select>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-600" htmlFor={`qty-${item.id}`}>الكمية</label>
                          <input id={`qty-${item.id}`} type="number" min="0.01" step="any" value={item.quantity} onChange={(event) => budget.updateItem(item.id, "quantity", event.target.value)} className="w-full rounded-lg border border-[#E4D3C3] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-slate-600" htmlFor={`price-${item.id}`}>سعر الوحدة (₪)</label>
                          <input id={`price-${item.id}`} type="number" min="0" step="any" value={item.unitPrice} onChange={(event) => budget.updateItem(item.id, "unitPrice", event.target.value)} className="w-full rounded-lg border border-[#E4D3C3] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" />
                        </div>
                      </div>
                      <p className="mt-3 text-left text-sm font-bold text-[#172B4D]" dir="ltr">{money(Number(item.quantity) * Number(item.unitPrice))} ₪</p>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* نموذج إضافة بند جديد وإجراءات الحفظ */}
            <aside className="space-y-5">
              <form onSubmit={budget.addItem} className="rounded-3xl bg-[#F2EEE7] p-5 shadow-sm sm:p-6">
                <h2 className="mb-5 text-xl font-bold text-[#172B4D]">أضف بنداً جديداً</h2>
                <label htmlFor="new-name" className="mb-1 block text-sm font-semibold">اسم البند</label>
                <input id="new-name" value={budget.newItem.name} onChange={(event) => budget.changeNewItem("name", event.target.value)} className="mb-4 w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="مثال: شراء خشب" />
                <div className="mb-4 grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="new-quantity" className="mb-1 block text-sm font-semibold">الكمية</label>
                    <input id="new-quantity" type="number" min="0.01" step="any" value={budget.newItem.quantity} onChange={(event) => budget.changeNewItem("quantity", event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" />
                  </div>
                  <div>
                    <label htmlFor="new-price" className="mb-1 block text-sm font-semibold">سعر الوحدة (₪)</label>
                    <input id="new-price" type="number" min="0" step="any" value={budget.newItem.unitPrice} onChange={(event) => budget.changeNewItem("unitPrice", event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="0" />
                  </div>
                </div>
                <label className="mb-5 flex cursor-pointer items-center gap-3 rounded-xl bg-[#E4D3C3] p-3 text-sm font-semibold text-[#172B4D]">
                  <input type="checkbox" checked={budget.newItem.optional} onChange={(event) => budget.changeNewItem("optional", event.target.checked)} className="h-4 w-4 accent-[#C65B32]" />
                  هذا بند اختياري ويمكن تعطيله لاحقاً
                </label>
                <button type="submit" className="w-full rounded-xl bg-[#172B4D] px-5 py-3 font-bold text-white transition hover:bg-[#243d64]">إضافة البند</button>
              </form>
              <div className="rounded-3xl bg-[#E4D3C3] p-5">
                <h3 className="font-bold text-[#172B4D]">حفظ الميزانية</h3>
                <button type="button" onClick={budget.saveBudget} className="mt-4 w-full rounded-xl bg-[#C65B32] px-5 py-3 font-bold text-white hover:bg-[#a94827]">احفظ الميزانية</button>
                {budget.message && <p role="status" className="mt-3 text-sm font-semibold text-[#172B4D]">{budget.message}</p>}
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
