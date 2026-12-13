import { useRequest } from "../js/request.js";
import logo from "../hirfa-logo.png";
import { signOut } from "../js/home.js";
import { useMenu } from "../js/services.js";

// صفحة تجهيز الطلب: جميع عناصر الواجهة وتنسيقات Tailwind داخل هذا الملف.
export default function Request() {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const accountButtonClass =
    "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 " +
    "px-3 text-label-md whitespace-nowrap hover:bg-white/10";

  const form = useRequest();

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
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="budget.html">
                    الميزانية والتقدير
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="request.html" aria-current="page">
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
          {/* مقدمة الصفحة */}
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-[#172B4D] md:text-4xl">جهّز طلب الخدمة</h1>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">أدخل احتياجك والموقع والموعد والميزانية والمواصفات. يمكنك حفظ مسودة والعودة لإكمالها لاحقاً.</p>
          </header>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
            {/* نموذج الاحتياج */}
            <form onSubmit={(event) => { event.preventDefault(); form.openReview(); }} className="space-y-6 rounded-3xl bg-[#F2EEE7] p-5 shadow-sm sm:p-8">
              <section>
                <h2 className="mb-4 text-xl font-bold text-[#172B4D]">1. وصف الاحتياج وموقع التنفيذ</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="request-title" className="mb-1 block text-sm font-semibold text-[#172B4D]">ما الخدمة التي تحتاجها؟ <span className="text-red-700">*</span></label>
                    <input id="request-title" value={form.title} onChange={(event) => form.setTitle(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="مثال: تفصيل طاولة خشبية للمكتب" />
                    {form.errors.title && <p className="mt-1 text-xs text-red-700">{form.errors.title}</p>}
                  </div>
                  <div>
                    <label htmlFor="request-city" className="mb-1 block text-sm font-semibold text-[#172B4D]">المدينة أو المنطقة <span className="text-red-700">*</span></label>
                    <input id="request-city" value={form.city} onChange={(event) => form.setCity(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="مثال: نابلس" />
                    {form.errors.city && <p className="mt-1 text-xs text-red-700">{form.errors.city}</p>}
                  </div>
                  <fieldset>
                    <legend className="mb-2 text-sm font-semibold text-[#172B4D]">طريقة توجيه الطلب</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${form.scope === "direct" ? "border-[#C65B32] bg-[#E4D3C3]" : "border-[#E4D3C3] bg-white"}`}>
                        <input type="radio" name="request-scope" value="direct" checked={form.scope === "direct"} onChange={(event) => form.setScope(event.target.value)} className="mt-1 accent-[#C65B32]" />
                        <span><span className="block text-sm font-bold text-[#172B4D]">جهة محددة</span><span className="mt-1 block text-xs leading-5 text-slate-600">توجيه المسودة إلى مختص تختاره لاحقاً.</span></span>
                      </label>
                      <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${form.scope === "broadcast" ? "border-[#C65B32] bg-[#E4D3C3]" : "border-[#E4D3C3] bg-white"}`}>
                        <input type="radio" name="request-scope" value="broadcast" checked={form.scope === "broadcast"} onChange={(event) => form.setScope(event.target.value)} className="mt-1 accent-[#C65B32]" />
                        <span><span className="block text-sm font-bold text-[#172B4D]">عدة مختصين</span><span className="mt-1 block text-xs leading-5 text-slate-600">إعداد الطلب للمقارنة مع أكثر من مختص.</span></span>
                      </label>
                    </div>
                  </fieldset>
                </div>
              </section>

              <section className="border-t border-[#E4D3C3] pt-6">
                <h2 className="mb-4 text-xl font-bold text-[#172B4D]">2. الموعد والميزانية</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="request-date" className="mb-1 block text-sm font-semibold text-[#172B4D]">الموعد المطلوب <span className="text-red-700">*</span></label>
                    <input id="request-date" type="date" value={form.desiredDate} onChange={(event) => form.setDesiredDate(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" />
                    {form.errors.desiredDate && <p className="mt-1 text-xs text-red-700">{form.errors.desiredDate}</p>}
                  </div>
                  <div>
                    <label htmlFor="request-budget" className="mb-1 block text-sm font-semibold text-[#172B4D]">الميزانية التقديرية (₪) <span className="text-red-700">*</span></label>
                    <input id="request-budget" type="number" min="0.01" step="any" value={form.budget} onChange={(event) => form.setBudget(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="مثال: 1500" />
                    {form.errors.budget && <p className="mt-1 text-xs text-red-700">{form.errors.budget}</p>}
                  </div>
                </div>
              </section>

              <section className="border-t border-[#E4D3C3] pt-6">
                <h2 className="mb-4 text-xl font-bold text-[#172B4D]">3. المواصفات</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="request-width" className="mb-1 block text-sm font-semibold text-[#172B4D]">العرض (سم) <span className="text-red-700">*</span></label>
                    <input id="request-width" type="number" min="0.1" step="any" value={form.widthCm} onChange={(event) => form.setWidthCm(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="120" />
                    {form.errors.widthCm && <p className="mt-1 text-xs text-red-700">{form.errors.widthCm}</p>}
                  </div>
                  <div>
                    <label htmlFor="request-depth" className="mb-1 block text-sm font-semibold text-[#172B4D]">العمق (سم) <span className="text-red-700">*</span></label>
                    <input id="request-depth" type="number" min="0.1" step="any" value={form.depthCm} onChange={(event) => form.setDepthCm(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="60" />
                    {form.errors.depthCm && <p className="mt-1 text-xs text-red-700">{form.errors.depthCm}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="request-material" className="mb-1 block text-sm font-semibold text-[#172B4D]">الخامة المطلوبة <span className="text-red-700">*</span></label>
                    <select id="request-material" value={form.material} onChange={(event) => form.setMaterial(event.target.value)} className="w-full rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C65B32]">
                      <option value="">اختر الخامة</option>
                      <option value="خشب طبيعي">خشب طبيعي</option>
                      <option value="خشب صناعي">خشب صناعي</option>
                      <option value="معدن">معدن</option>
                      <option value="زجاج">زجاج</option>
                      <option value="أخرى / يحدد لاحقاً">أخرى / يحدد لاحقاً</option>
                    </select>
                    {form.errors.material && <p className="mt-1 text-xs text-red-700">{form.errors.material}</p>}
                  </div>
                </div>
              </section>

              <section className="border-t border-[#E4D3C3] pt-6">
                <h2 className="mb-2 text-xl font-bold text-[#172B4D]">4. الصور والملاحظات</h2>
                <label htmlFor="request-images" className="mb-2 block text-sm font-semibold text-[#172B4D]">صور مرجعية (اختياري)</label>
                <input id="request-images" type="file" accept="image/png,image/jpeg" multiple onChange={form.selectImages} className="block w-full rounded-xl border border-[#E4D3C3] bg-white p-3 text-sm file:ml-3 file:rounded-lg file:border-0 file:bg-[#E4D3C3] file:px-3 file:py-2 file:font-semibold file:text-[#172B4D]" />
                <p className="mt-2 text-xs text-slate-500">صور PNG أو JPG، بحد أقصى 10 ميغابايت للصورة.</p>
                {form.previews.length > 0 && <div className="mt-4 flex flex-wrap gap-3">{form.previews.map((url, index) => <img key={url} src={url} alt={`صورة مرجعية ${index + 1}`} className="h-24 w-24 rounded-xl border border-[#E4D3C3] object-cover" />)}</div>}
                <label htmlFor="request-notes" className="mb-2 mt-5 block text-sm font-semibold text-[#172B4D]">ملاحظات إضافية</label>
                <textarea id="request-notes" rows="4" maxLength={500} value={form.notes} onChange={(event) => form.setNotes(event.target.value)} className="w-full resize-y rounded-xl border border-[#E4D3C3] bg-white px-4 py-3 text-sm leading-6 outline-none focus:ring-2 focus:ring-[#C65B32]" placeholder="أضف أي تفاصيل تساعد المختص على فهم طلبك..." />
                <p className="mt-1 text-left text-xs text-slate-500">{form.notes.length}/500</p>
              </section>

              <div className="flex flex-wrap gap-3 border-t border-[#E4D3C3] pt-6">
                <button type="button" onClick={form.saveDraft} className="rounded-xl border border-[#172B4D] px-5 py-3 text-sm font-bold text-[#172B4D] hover:bg-[#E4D3C3]">حفظ مسودة</button>
                <button type="submit" className="rounded-xl bg-[#C65B32] px-6 py-3 text-sm font-bold text-white hover:bg-[#a94827]">مراجعة الطلب</button>
              </div>
              {form.message && <p role="status" className="rounded-xl bg-[#E4D3C3] p-3 text-sm font-semibold text-[#172B4D]">{form.message}</p>}
            </form>

            {/* ملخص الطلب */}
            <aside className="space-y-5">
              <section className="rounded-3xl bg-[#172B4D] p-6 text-white shadow-sm">
                <p className="text-sm font-semibold text-[#E4D3C3]">ملخص الطلب</p>
                <h2 className="mt-2 text-xl font-bold">{form.title.trim() || "طلب خدمة جديد"}</h2>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-3"><dt className="text-white/65">الموقع</dt><dd className="text-left font-semibold">{form.city || "لم يُحدد بعد"}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-white/65">التوجيه</dt><dd className="font-semibold">{form.scope === "direct" ? "جهة محددة" : "عدة مختصين"}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-white/65">الموعد</dt><dd className="font-semibold">{form.desiredDate || "لم يُحدد بعد"}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-white/65">الميزانية</dt><dd className="font-semibold">{form.budget ? `${Number(form.budget).toLocaleString("en-US")} ₪` : "لم تُحدد بعد"}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-white/65">الأبعاد</dt><dd className="font-semibold" dir="ltr">{form.widthCm || "—"} × {form.depthCm || "—"} cm</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-white/65">الخامة</dt><dd className="font-semibold">{form.material || "لم تُحدد بعد"}</dd></div>
                </dl>
              </section>
            </aside>
          </div>

          {/* شاشة المراجعة تظهر داخل الصفحة ولا تنفذ إرسالاً حقيقياً */}
          {form.showReview && (
            <section className="mt-6 rounded-3xl border-2 border-[#C65B32] bg-[#F2EEE7] p-6 shadow-sm" aria-label="مراجعة الطلب">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#C65B32]">مرحلة المراجعة</p>
                  <h2 className="mt-1 text-2xl font-bold text-[#172B4D]">راجع تفاصيل طلبك</h2>
                </div>
                <button type="button" onClick={form.closeReview} className="rounded-lg border border-[#172B4D]/20 px-4 py-2 text-sm font-semibold text-[#172B4D]">إغلاق</button>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-700">{form.title} — {form.city} — موعد مطلوب: {form.desiredDate} — الميزانية: {Number(form.budget).toLocaleString("en-US")} ₪ — الأبعاد: {form.widthCm} × {form.depthCm} سم — الخامة: {form.material}.</p>
              {form.notes && <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">الملاحظات: {form.notes}</p>}
              <button type="button" onClick={form.saveDraft} className="mt-5 rounded-xl bg-[#C65B32] px-5 py-3 text-sm font-bold text-white hover:bg-[#a94827]">احفظ المسودة بعد المراجعة</button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
