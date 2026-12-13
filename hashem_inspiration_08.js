import { useState, useEffect } from "react";

const API_BASE = "http://127.0.0.1:3000";

function HashemInspiration08({ onSelectIdea }) {
  const [ideas, setIdeas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadInspirationData() {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const [ideasResponse, categoriesResponse] = await Promise.all([
          fetch(API_BASE + "/inspiration"),
          fetch(API_BASE + "/categories?type=inspiration"),
        ]);

        if (!ideasResponse.ok || !categoriesResponse.ok) {
          throw new Error("تعذّر تحميل أفكار الإلهام من الخادم.");
        }

        const ideasData = await ideasResponse.json();
        const categoriesData = await categoriesResponse.json();

        setIdeas(ideasData);
        setCategories([
          { id: "all", value: "all", name: "الكل" },
          ...categoriesData,
        ]);
      } catch (error) {
        setErrorMessage(error.message || "حدث خطأ أثناء الاتصال بالخادم.");
      } finally {
        setIsLoading(false);
      }
    }

    loadInspirationData();
  }, []);

  async function handleSelectIdea(idea) {
    try {
      await fetch(API_BASE + "/draft", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inspirationId: idea.id }),
      });
    } catch (error) {
      // يمكن المتابعة حتى لو تعذر حفظ المسودة مؤقتاً
    }

    if (onSelectIdea) {
      onSelectIdea(idea);
    }
  }

  const trimmedQuery = searchQuery.trim();
  const filteredIdeas = ideas.filter((idea) => {
    const matchesCategory =
      activeCategory === "all" || idea.kind === activeCategory;
    const matchesSearch =
      trimmedQuery === "" || idea.title.includes(trimmedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#FCF9F3] text-[#252A31]"
    >
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-[#172B4D] sm:text-4xl">
            معرض الإلهام
          </h1>
          <p className="mt-2 max-w-2xl leading-relaxed text-[#5E5B56]">
            اختَر فكرة لطاولتك الخشبية، وبعدها حدّد المقاس المناسب إلك.
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <label htmlFor="idea-search" className="sr-only">
              ابحث بعنوان الفكرة
            </label>
            <input
              id="idea-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="ابحث بعنوان الفكرة..."
              className="min-h-11 w-full rounded-lg border border-[#877F75] bg-white px-3 text-sm text-[#252A31] placeholder:text-[#877F75]"
            />
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="تصفية الأفكار حسب التصنيف"
          >
            {categories.map((category) => {
              const isPressed = activeCategory === category.value;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isPressed}
                  onClick={() => setActiveCategory(category.value)}
                  className={
                    "min-h-11 cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors " +
                    (isPressed
                      ? "border-[#172B4D] bg-[#172B4D] text-white"
                      : "border-[#172B4D]/25 bg-white text-[#172B4D] hover:bg-[#E4D3C3]")
                  }
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {isLoading && (
          <p className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-6 text-center text-sm font-semibold text-[#5E5B56]">
            جاري تحميل الأفكار...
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

        {!isLoading && !errorMessage && filteredIdeas.length > 0 && (
          <div
            id="ideas-grid"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredIdeas.map((idea) => (
              <article
                key={idea.id}
                data-category={idea.kind}
                className="flex flex-col overflow-hidden rounded-xl border border-[#D8D0C5] bg-[#F2EEE7]"
              >
                {idea.imagePath && (
                  <img
                    src={API_BASE + idea.imagePath}
                    alt={idea.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col items-start p-5">
                  <h2 className="text-xl font-bold text-[#172B4D]">
                    {idea.title}
                  </h2>
                  <p className="mt-2 mb-4 text-sm text-[#5E5B56]">
                    {idea.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectIdea(idea)}
                    className="mt-auto inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-[#A34425] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172B4D]"
                  >
                    صمّم على هالفكرة{" "}
                    <span className="ms-2" aria-hidden="true">
                      ←
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {!isLoading && !errorMessage && filteredIdeas.length === 0 && (
          <p
            id="no-results"
            role="status"
            className="rounded-xl border border-[#D8D0C5] bg-[#F2EEE7] p-8 text-center text-base font-semibold text-[#5E5B56]"
          >
            ما لقينا أفكار مطابقة
          </p>
        )}
      </main>
    </div>
  );
}

export default HashemInspiration08;