import { useState, useEffect } from "react";
import { apiBase as API_BASE, useMenu } from "../js/services.js";
import logo from "../hirfa-logo.png";
import { signOut } from "../js/home.js";

function HashemSpacePlanner13() {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const accountButtonClass =
    "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 " +
    "px-3 text-label-md whitespace-nowrap hover:bg-white/10";

  const [layouts, setLayouts] = useState([]);
  const [activeLayoutId, setActiveLayoutId] = useState("wall-plan");
  const [deskIndex, setDeskIndex] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadPlannerData() {
      const loadError = "مخططات الغرفة مش متاحة هلا.";
      try {
        setIsLoading(true);
        setErrorMessage("");

        const [layoutsResponse, planResponse] = await Promise.all([
          fetch(API_BASE + "/roomLayouts"),
          fetch(API_BASE + "/plan"),
        ]);

        if (!layoutsResponse.ok || !planResponse.ok) {
          throw new Error(loadError);
        }

        const layoutsData = await layoutsResponse.json();
        const planData = await planResponse.json();

        setLayouts(layoutsData);

        const initialLayoutId = planData?.layoutId ?? "wall-plan";
        setActiveLayoutId(initialLayoutId);

        const centerLayout = layoutsData.find(
          (layout) => layout.id === "center-plan"
        );
        const savedDesk = planData?.items?.find(
          (item) => item.id === "piece-01"
        );

        if (centerLayout && savedDesk && initialLayoutId === "center-plan") {
          const matchedIndex = centerLayout.tablePositionsCm.indexOf(
            savedDesk.xCm
          );
          if (matchedIndex !== -1) {
            setDeskIndex(matchedIndex);
          }
        }
      } catch {
        setErrorMessage(loadError);
      } finally {
        setIsLoading(false);
      }
    }

    loadPlannerData();
  }, []);

  async function savePlanToApi(layout, nextDeskIndex) {
    if (!layout) {
      return;
    }

    const updatedItems = layout.items.map((item) => {
      if (item.id === "piece-01" && layout.id === "center-plan") {
        return {
          ...item,
          xCm: layout.tablePositionsCm[nextDeskIndex],
        };
      }
      return item;
    });

    try {
      await fetch(API_BASE + "/plan", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          layoutId: layout.id,
          roomWidthCm: layout.roomWidthCm,
          roomDepthCm: layout.roomDepthCm,
          items: updatedItems,
        }),
      });
    } catch (error) {
      // يمكن متابعة المعاينة في الواجهة حتى لو تعذر الحفظ على الخادم
    }
  }

  function handleSelectLayout(layoutId) {
    setActiveLayoutId(layoutId);
    const chosenLayout = layouts.find((item) => item.id === layoutId);
    const initialIndex = layoutId === "center-plan" ? 1 : 0;

    if (layoutId === "center-plan") {
      setDeskIndex(1);
    }

    savePlanToApi(chosenLayout, initialIndex);
  }

  function handleMoveRight() {
    if (deskIndex <= 0) {
      return;
    }
    const nextIndex = deskIndex - 1;
    setDeskIndex(nextIndex);
    savePlanToApi(currentLayout, nextIndex);
  }

  function handleMoveLeft() {
    if (!currentLayout || deskIndex >= currentLayout.tablePositionsCm.length - 1) {
      return;
    }
    const nextIndex = deskIndex + 1;
    setDeskIndex(nextIndex);
    savePlanToApi(currentLayout, nextIndex);
  }

  const currentLayout =
    layouts.find((layout) => layout.id === activeLayoutId) ?? layouts[0];

  function getPieceStyle(item, layout) {
    const xCm =
      item.id === "piece-01" && layout.id === "center-plan"
        ? layout.tablePositionsCm[deskIndex]
        : item.xCm;

    return {
      insetInlineStart: (xCm / layout.roomWidthCm) * 100 + "%",
      top: (item.yCm / layout.roomDepthCm) * 100 + "%",
      width: (item.widthCm / layout.roomWidthCm) * 100 + "%",
      height: (item.depthCm / layout.roomDepthCm) * 100 + "%",
    };
  }

  function getPieceClassName(itemId) {
    if (itemId === "piece-01") {
      return "absolute flex items-center justify-center rounded-md border border-[#7C4B2C] bg-[#C4946B] text-xs font-bold text-[#252A31] transition-all duration-200 sm:text-sm";
    }
    if (itemId === "piece-02") {
      return "absolute flex items-center justify-center rounded-md bg-[#172B4D] text-[11px] font-semibold text-white sm:text-sm";
    }
    return "absolute flex items-center justify-center rounded-md border border-[#A88B6A] bg-[#E4D3C3] text-[11px] font-semibold text-[#252A31] sm:text-sm";
  }

  return (
    <div
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#FCF9F3] text-[#252A31]"
      onKeyDown={handleEscape}
    >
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
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="space-planner.html" aria-current="page">
                    تخطيط المساحة
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="find-specialist.html">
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

      <main id="main" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-[#172B4D] sm:text-4xl">
            جهّز مساحتك
          </h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-[#5E5B56]">
            اختَر ترتيب الطاولة والكرسي والرفوف بالنسبة للنافذة والمدخل.
          </p>
        </div>

        {isLoading && (
          <p className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-6 text-center text-sm font-semibold text-[#5E5B56]">
            جاري تحميل مخطط الغرفة...
          </p>
        )}

        {!isLoading && errorMessage && (
          <p
            role="alert"
            className="rounded-xl border border-[#A34425]/40 bg-[#F2EEE7] p-6 text-center text-sm font-semibold text-[#A34425]"
          >
            {errorMessage}
          </p>
        )}

        {!isLoading && !errorMessage && currentLayout && (
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <section
              className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-5 sm:p-6"
              aria-labelledby="layout-title"
            >
              <h2 id="layout-title" className="text-xl font-bold text-[#172B4D]">
                توزيع القطع
              </h2>
              <div
                className="mt-4 grid grid-cols-1 gap-3"
                role="group"
                aria-label="اختر التوزيع"
              >
                {layouts.map((layout) => {
                  const isPressed = activeLayoutId === layout.id;
                  return (
                    <button
                      key={layout.id}
                      type="button"
                      aria-pressed={isPressed}
                      onClick={() => handleSelectLayout(layout.id)}
                      className={
                        "cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors " +
                        (isPressed
                          ? "border-[#172B4D] bg-[#172B4D] text-white"
                          : "border-[#172B4D]/25 bg-white text-[#172B4D] hover:bg-[#E4D3C3]")
                      }
                    >
                      {layout.name}
                    </button>
                  );
                })}
              </div>
            </section>

            <section
              className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-4 sm:p-6"
              aria-label="مخطط الغرفة"
            >
              <div id={currentLayout.id}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="mb-1 text-lg font-bold text-[#172B4D]">
                      الطاولة {currentLayout.name}
                    </h2>
                    <p className="text-sm text-[#5E5B56]">
                      {currentLayout.id === "wall-plan"
                        ? "خلي وسط الغرفة مفتوح للحركة."
                        : "خلّي مساحة للحركة حول الطاولة."}
                    </p>
                  </div>

                  {currentLayout.id === "center-plan" && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        id="move-right"
                        type="button"
                        onClick={handleMoveRight}
                        disabled={deskIndex === 0}
                        className="min-h-10 cursor-pointer rounded-lg border border-[#172B4D]/25 bg-white px-3 py-1.5 text-sm font-semibold text-[#172B4D] hover:bg-[#E4D3C3] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        حرّك يمين
                      </button>
                      <button
                        id="move-left"
                        type="button"
                        onClick={handleMoveLeft}
                        disabled={
                          deskIndex ===
                          currentLayout.tablePositionsCm.length - 1
                        }
                        className="min-h-10 cursor-pointer rounded-lg border border-[#172B4D]/25 bg-white px-3 py-1.5 text-sm font-semibold text-[#172B4D] hover:bg-[#E4D3C3] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        حرّك يسار
                      </button>
                    </div>
                  )}
                </div>

                <div
                  role="img"
                  aria-label={
                    "الطاولة " +
                    currentLayout.name +
                    " في غرفة عرضها " +
                    currentLayout.roomWidthCm +
                    " سم وعمقها " +
                    currentLayout.roomDepthCm +
                    " سم، مع كرسي ورفوف ونافذة ومدخل"
                  }
                  className="relative mx-auto aspect-[7/6] w-full max-w-[430px] rounded-xl border-4 border-[#172B4D] bg-[#F6F3ED]"
                >
                  <span className="absolute top-3 start-3 rounded bg-white px-2 py-1 text-xs font-semibold text-[#172B4D]">
                    {currentLayout.roomWidthCm} × {currentLayout.roomDepthCm} سم
                  </span>

                  <span
                    className="absolute bottom-0 end-[10%] h-2 w-[16%] bg-[#CFB89C]"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 end-[10%] text-xs text-[#5E5B56]">
                    المدخل
                  </span>

                  <span
                    className="absolute top-[24%] end-0 h-[25%] w-1.5 bg-[#77AAB7]"
                    aria-hidden="true"
                  />
                  <span className="absolute top-[28%] end-2 text-[11px] font-semibold text-[#235763]">
                    نافذة
                  </span>

                  {currentLayout.items.map((item) => (
                    <span
                      key={item.id}
                      id={
                        item.id === "piece-01" &&
                        currentLayout.id === "center-plan"
                          ? "center-desk"
                          : undefined
                      }
                      style={getPieceStyle(item, currentLayout)}
                      className={getPieceClassName(item.id)}
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>

              <ul
                className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-[#5E5B56]"
                aria-label="مفتاح المخطط"
              >
                <li className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-sm bg-[#C4946B]"
                    aria-hidden="true"
                  />
                  طاولة
                </li>
                <li className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-sm bg-[#172B4D]"
                    aria-hidden="true"
                  />
                  كرسي
                </li>
                <li className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-sm border border-[#A88B6A] bg-[#E4D3C3]"
                    aria-hidden="true"
                  />
                  رفوف
                </li>
                <li className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-sm bg-[#77AAB7]"
                    aria-hidden="true"
                  />
                  نافذة
                </li>
              </ul>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default HashemSpacePlanner13;
