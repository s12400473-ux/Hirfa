import { useState, useEffect } from "react";
import { apiBase as API_BASE, useMenu } from "../js/services.js";
import logo from "../hirfa-logo.png";
import { signOut } from "../js/home.js";

function HashemCustomize09({ selectedIdea: propIdea }) {
  const { menu, toggleMenu, handleEscape } = useMenu();
  const accountButtonClass =
    "inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-white/30 " +
    "px-3 text-label-md whitespace-nowrap hover:bg-white/10";

  const [options, setOptions] = useState(null);
  const [selectedIdea, setSelectedIdea] = useState(propIdea ?? null);

  const [widthInput, setWidthInput] = useState(120);
  const [depthInput, setDepthInput] = useState(60);
  const [heightInput, setHeightInput] = useState(75);
  const [materialInput, setMaterialInput] = useState("بلوط");
  const [edgeInput, setEdgeInput] = useState("مستقيمة");

  const [appliedSpecs, setAppliedSpecs] = useState({
    widthCm: 120,
    depthCm: 60,
    heightCm: 75,
    material: "بلوط",
    color: "#C4946B",
    edge: "مستقيمة",
    radiusPx: 2,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    async function loadCustomizeData() {
      const loadError = "خيارات التصميم مش متاحة هلا.";
      try {
        setIsLoading(true);
        setErrorMessage("");

        const [optionsResponse, draftResponse, ideasResponse] =
          await Promise.all([
            fetch(API_BASE + "/customizationOptions"),
            fetch(API_BASE + "/draft"),
            fetch(API_BASE + "/inspiration"),
          ]);

        if (!optionsResponse.ok || !draftResponse.ok) {
          throw new Error(loadError);
        }

        const optionsData = await optionsResponse.json();
        const draftData = await draftResponse.json();
        const ideasData = ideasResponse.ok ? await ideasResponse.json() : [];

        setOptions(optionsData);

        const initialSpecs = draftData?.specifications ?? optionsData.defaults;
        const matchedMaterial =
          optionsData.materials.find(
            (item) => item.name === initialSpecs.material
          ) ?? optionsData.materials[0];
        const matchedEdge =
          optionsData.edges.find((item) => item.name === initialSpecs.edge) ??
          optionsData.edges[0];

        setWidthInput(initialSpecs.widthCm);
        setDepthInput(initialSpecs.depthCm);
        setHeightInput(initialSpecs.heightCm);
        setMaterialInput(matchedMaterial.name);
        setEdgeInput(matchedEdge.name);

        setAppliedSpecs({
          widthCm: initialSpecs.widthCm,
          depthCm: initialSpecs.depthCm,
          heightCm: initialSpecs.heightCm,
          material: matchedMaterial.name,
          color: matchedMaterial.color,
          edge: matchedEdge.name,
          radiusPx: matchedEdge.radiusPx,
        });

        if (!propIdea && draftData?.inspirationId) {
          const foundIdea = ideasData.find(
            (item) => item.id === draftData.inspirationId
          );
          if (foundIdea) {
            setSelectedIdea(foundIdea);
          }
        }
      } catch {
        setErrorMessage(loadError);
      } finally {
        setIsLoading(false);
      }
    }

    loadCustomizeData();
  }, [propIdea]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!options) {
      return;
    }

    const matchedMaterial =
      options.materials.find((item) => item.name === materialInput) ??
      options.materials[0];
    const matchedEdge =
      options.edges.find((item) => item.name === edgeInput) ?? options.edges[0];

    const nextSpecs = {
      widthCm: Number(widthInput),
      depthCm: Number(depthInput),
      heightCm: Number(heightInput),
      material: matchedMaterial.name,
      edge: matchedEdge.name,
    };

    setAppliedSpecs({
      ...nextSpecs,
      color: matchedMaterial.color,
      radiusPx: matchedEdge.radiusPx,
    });

    try {
      setSaveMessage("");
      const response = await fetch(API_BASE + "/draft", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ specifications: nextSpecs }),
      });

      if (!response.ok) throw new Error();
      setSaveMessage("انحفظت المواصفات.");
    } catch {
      setSaveMessage("تحدّثت المعاينة. ما قدرنا نحفظ المواصفات.");
    }
  }

  const widthBounds = options?.dimensions?.widthCm ?? { min: 60, max: 220 };
  const depthBounds = options?.dimensions?.depthCm ?? { min: 35, max: 120 };
  const heightBounds = options?.dimensions?.heightCm ?? { min: 45, max: 90 };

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
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="customize.html" aria-current="page">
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
            صمّم طلبك
          </h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-[#5E5B56]">
            اختَر أبعاد طاولتك ونوع الخشب وشكل الحواف.
          </p>
        </div>

        {isLoading && (
          <p className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-6 text-center text-sm font-semibold text-[#5E5B56]">
            جاري تحميل خيارات التصميم...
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

        {!isLoading && !errorMessage && options && (
          <>
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
              <section
                className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-5 sm:p-6"
                aria-labelledby="size-title"
              >
                {selectedIdea && (
                  <div className="mb-4 flex items-center gap-3 rounded-lg bg-[#E4D3C3] p-3">
                    {selectedIdea.imagePath && (
                      <img
                        src={API_BASE + selectedIdea.imagePath}
                        alt=""
                        className="h-14 w-20 shrink-0 rounded object-cover"
                      />
                    )}
                    <p className="text-sm text-[#172B4D]">
                      الفكرة المختارة{" "}
                      <strong className="block">{selectedIdea.title}</strong>
                    </p>
                  </div>
                )}

                <h2 id="size-title" className="text-xl font-bold text-[#172B4D]">
                  مواصفات الطاولة
                </h2>

                <form id="size-form" onSubmit={handleSubmit} className="mt-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="width"
                        className="mb-1 block text-sm font-semibold"
                      >
                        العرض (سم)
                      </label>
                      <input
                        id="width"
                        name="widthCm"
                        type="number"
                        min={widthBounds.min}
                        max={widthBounds.max}
                        value={widthInput}
                        onChange={(event) => setWidthInput(event.target.value)}
                        required
                        className="min-h-11 w-full rounded-lg border border-[#877F75] bg-white px-3"
                      />
                      <p className="mt-1 text-sm text-[#5E5B56]">
                        من {widthBounds.min} إلى {widthBounds.max} سم
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="depth"
                        className="mb-1 block text-sm font-semibold"
                      >
                        العمق (سم)
                      </label>
                      <input
                        id="depth"
                        name="depthCm"
                        type="number"
                        min={depthBounds.min}
                        max={depthBounds.max}
                        value={depthInput}
                        onChange={(event) => setDepthInput(event.target.value)}
                        required
                        className="min-h-11 w-full rounded-lg border border-[#877F75] bg-white px-3"
                      />
                      <p className="mt-1 text-sm text-[#5E5B56]">
                        من {depthBounds.min} إلى {depthBounds.max} سم
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="height"
                        className="mb-1 block text-sm font-semibold"
                      >
                        الارتفاع (سم)
                      </label>
                      <input
                        id="height"
                        name="heightCm"
                        type="number"
                        min={heightBounds.min}
                        max={heightBounds.max}
                        value={heightInput}
                        onChange={(event) => setHeightInput(event.target.value)}
                        required
                        className="min-h-11 w-full rounded-lg border border-[#877F75] bg-white px-3"
                      />
                      <p className="mt-1 text-sm text-[#5E5B56]">
                        من {heightBounds.min} إلى {heightBounds.max} سم
                      </p>
                    </div>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="mb-2 text-sm font-semibold">
                      نوع الخشب
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {options.materials.map((material) => (
                        <label
                          key={material.id}
                          className="flex cursor-pointer items-center gap-2 rounded-md border border-[#D8D0C5] bg-white px-3 py-2 text-sm"
                        >
                          <input
                            type="radio"
                            name="material"
                            value={material.name}
                            checked={materialInput === material.name}
                            onChange={() => setMaterialInput(material.name)}
                          />
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: material.color }}
                            aria-hidden="true"
                          />
                          {material.name}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="mt-5">
                    <legend className="mb-2 text-sm font-semibold">
                      شكل الحواف
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {options.edges.map((edge) => (
                        <label
                          key={edge.id}
                          className="flex cursor-pointer items-center gap-2 rounded-md border border-[#D8D0C5] bg-white px-3 py-2 text-sm"
                        >
                          <input
                            type="radio"
                            name="edge"
                            value={edge.name}
                            checked={edgeInput === edge.name}
                            onChange={() => setEdgeInput(edge.name)}
                          />
                          {edge.name}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <button
                    type="submit"
                    className="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-[#A34425] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172B4D]"
                  >
                    حدّث المعاينة
                  </button>

                  {saveMessage && (
                    <p
                      role="status"
                      className="mt-3 text-sm font-semibold text-[#235763]"
                    >
                      {saveMessage}
                    </p>
                  )}
                </form>
              </section>

              <section
                className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-5 sm:p-6"
                aria-labelledby="preview-title"
              >
                <h2
                  id="preview-title"
                  className="text-xl font-bold text-[#172B4D]"
                >
                  معاينة سطح الطاولة
                </h2>
                <div className="mt-4 flex min-h-44 items-center justify-center overflow-x-auto rounded-lg border border-[#D8D0C5] bg-[#FCF9F3] p-4">
                  <div
                    id="table-preview"
                    style={{
                      width: appliedSpecs.widthCm + "px",
                      height: appliedSpecs.depthCm + "px",
                      backgroundColor: appliedSpecs.color,
                      borderRadius: appliedSpecs.radiusPx + "px",
                    }}
                    className="border-2 border-[#7C4B2C] shadow-sm transition-all duration-200"
                    aria-hidden="true"
                  />
                </div>
                <p
                  id="preview-size"
                  role="status"
                  className="mt-3 text-sm font-semibold text-[#172B4D]"
                >
                  العرض {appliedSpecs.widthCm} سم، العمق {appliedSpecs.depthCm} سم،
                  الارتفاع {appliedSpecs.heightCm} سم • {appliedSpecs.material}،
                  حواف {appliedSpecs.edge}
                </p>
              </section>
            </div>

            <p className="mt-6">
              <a
                href="space-planner.html"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#172B4D]/25 bg-white px-4 py-2 text-sm font-semibold text-[#172B4D] transition-colors hover:bg-[#E4D3C3]"
              >
                شوف توزيعات الغرفة ←
              </a>
            </p>
          </>
        )}
      </main>
    </div>
  );
}

export default HashemCustomize09;
