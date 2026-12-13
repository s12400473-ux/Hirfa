import { useFindSpecialist } from "../js/find-specialist.js";
import logo from "../hirfa-logo.png";
import { signOut } from "../js/home.js";
import { useMenu } from "../js/services.js";

// صفحة دلّني على المختص: الواجهة مكتوبة بـ JSX وتنسيق Tailwind مباشرة.
export default function FindSpecialist() {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const accountButtonClass =
    "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 " +
    "px-3 text-label-md whitespace-nowrap hover:bg-white/10";

  const wizard = useFindSpecialist();
  const { step, totalSteps, question, selected, showResult, profile } = wizard;
  const progress = showResult ? 100 : ((step + 1) / totalSteps) * 100;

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
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="find-specialist.html" aria-current="page">
                    دلّني على المختص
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
          {/* عنوان الصفحة وشريط تقدم الأسئلة */}
          <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#172B4D] md:text-4xl">دلّني على المختص</h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">أجب عن ثلاثة أسئلة قصيرة للحصول على تخصص استرشادي يناسب طبيعة عملك.</p>
            </div>
            <div className="w-full rounded-2xl bg-[#F2EEE7] p-4 shadow-sm md:max-w-sm">
              <div className="mb-2 flex items-center justify-between text-sm font-semibold text-[#172B4D]">
                <span>{showResult ? "اكتملت الأسئلة" : `الخطوة ${step + 1} من ${totalSteps}`}</span>
                <span>{Math.round(progress)}٪</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#E4D3C3]">
                <div className="h-full rounded-full bg-[#C65B32] transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </header>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
            {/* منطقة السؤال والاختيارات */}
            <section className="rounded-3xl bg-[#F2EEE7] p-5 shadow-sm sm:p-8">
              {!showResult ? (
                <>
                  <div className="mb-6">
                    <span className="mb-3 inline-flex rounded-full bg-[#E4D3C3] px-3 py-1 text-xs font-bold text-[#172B4D]">السؤال {step + 1}</span>
                    <h2 className="text-2xl font-bold text-[#172B4D]">{question.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{question.description}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {question.options.map((option) => {
                      const isSelected = selected === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => wizard.chooseAnswer(option.id)}
                          className={`rounded-2xl border p-5 text-right transition hover:-translate-y-0.5 hover:shadow-md ${isSelected ? "border-[#C65B32] bg-[#E4D3C3] ring-2 ring-[#C65B32]/30" : "border-transparent bg-white/70"}`}
                        >
                          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D] text-2xl text-white">{option.icon}</span>
                          <span className="block text-lg font-bold text-[#172B4D]">{option.title}</span>
                          <span className="mt-2 block text-sm leading-6 text-slate-600">{option.description}</span>
                          {isSelected && <span className="mt-3 inline-block text-xs font-bold text-[#C65B32]">تم الاختيار ✓</span>}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#E4D3C3] pt-5">
                    <button type="button" onClick={wizard.previousStep} disabled={step === 0} className="rounded-xl border border-[#172B4D]/20 px-5 py-3 text-sm font-semibold text-[#172B4D] transition hover:bg-[#E4D3C3] disabled:cursor-not-allowed disabled:opacity-40">السابق</button>
                    <button type="button" onClick={wizard.nextStep} disabled={!selected} className="rounded-xl bg-[#C65B32] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a94827] disabled:cursor-not-allowed disabled:opacity-40">{step === totalSteps - 1 ? "عرض التوصية" : "التالي"}</button>
                  </div>
                </>
              ) : (
                <div>
                  <span className="inline-flex rounded-full bg-[#E4D3C3] px-3 py-1 text-xs font-bold text-[#172B4D]">التوصية الاسترشادية</span>
                  <h2 className="mt-4 text-2xl font-bold text-[#172B4D]">التخصص الأنسب لاحتياجك</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">بناءً على إجاباتك، يمكنك البدء بالبحث عن المختص التالي:</p>
                  <div className="mt-6 rounded-2xl bg-[#172B4D] p-6 text-white">
                    <p className="text-sm text-white/70">التخصص المقترح</p>
                    <h3 className="mt-2 text-2xl font-bold">{profile.role}</h3>
                    <p className="mt-2 text-sm text-[#E4D3C3]">{profile.workshop}</p>
                    <p className="mt-5 leading-7 text-white/90">{profile.reason}</p>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-bold text-[#172B4D]">معلومات جهّزها قبل التواصل</h3>
                    <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-7 text-slate-700">
                      {profile.info.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E4D3C3] pt-5">
                    <button type="button" onClick={wizard.previousStep} className="rounded-xl border border-[#172B4D]/20 px-5 py-3 text-sm font-semibold text-[#172B4D] hover:bg-[#E4D3C3]">تعديل الإجابات</button>
                    <button type="button" onClick={wizard.restart} className="rounded-xl bg-[#C65B32] px-5 py-3 text-sm font-bold text-white hover:bg-[#a94827]">ابدأ من جديد</button>
                  </div>
                </div>
              )}
            </section>

            {/* بطاقة إرشادية جانبية لا تدّعي وجود تقييم أو اعتماد حقيقي */}
            <aside className="flex flex-col gap-4">
              <div className="rounded-3xl bg-[#E4D3C3] p-6">
                <span className="text-3xl" aria-hidden="true">🧭</span>
                <h2 className="mt-3 text-xl font-bold text-[#172B4D]">كيف تستفيد من التوصية؟</h2>
                <p className="mt-2 text-sm leading-7 text-slate-700">التوصية نقطة بداية تساعدك على تحديد التخصص، وليست اعتماداً لمهني أو ضماناً لجودة الخدمة.</p>
              </div>
              <div className="rounded-3xl bg-[#F2EEE7] p-6 shadow-sm">
                <h3 className="font-bold text-[#172B4D]">قبل اختيار المختص</h3>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                  <li>• اطلب أمثلة لأعمال مشابهة.</li>
                  <li>• اتفق على الخامات والمقاسات بوضوح.</li>
                  <li>• قارن السعر والمدة ونطاق العمل.</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
