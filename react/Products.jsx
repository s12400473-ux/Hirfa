import { useRef, useState } from 'react';
import { detailsUrl, filterCatalog, initialFilters, isFavorite, loadProducts, money, useApi, useFavorites } from './products.js';
import logo from './images/hirfa-logo.png';

function ProductCard({ product, saved, onFavorite, disabled }) {
  const href = detailsUrl(product);
  return (
    <article className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e4d3c3] [&_img]:size-full [&_img]:object-cover">
        {product.images[0] && <a href={href}><img src={product.images[0]} alt={product.name} loading="lazy" /></a>}
        {product.material && <span className="absolute start-2 top-2 max-w-3/4 rounded bg-[#172b4d] px-2 py-1 text-xs text-white">{product.material}</span>}
        <button type="button" className="absolute end-2 top-2 inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#fcf9f3] text-xl text-[#172b4d] aria-pressed:text-[#a14019] disabled:cursor-wait disabled:opacity-70" aria-label={'المفضلة: ' + product.name}
          aria-pressed={saved} disabled={disabled} onClick={onFavorite}>{saved ? '♥' : '♡'}</button>
      </div>
      <div className="p-4 flex flex-col flex-1 gap-2">
        {product.workshop && <p className="text-sm leading-relaxed text-[#44474e]">{product.workshop}</p>}
        <h3><a href={href}>{product.name}</a></h3>
        <p className="text-sm leading-relaxed text-[#44474e]">{product.description}</p>
        <div className="flex flex-wrap justify-between items-center gap-2 mt-auto pt-2">
          <strong className="whitespace-nowrap font-bold text-[#a14019]">{money(product.unitPrice)}</strong>
          <a className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#172b4d] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#001637] disabled:cursor-wait disabled:opacity-60" href={href}>تفاصيل المنتج</a>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const [menu, setMenu] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [material, setMaterial] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const savedCheckbox = useRef(null);
  const remote = useApi(loadProducts);
  const favoriteState = useFavorites();
  const { favorites, toggle } = favoriteState;
  const { items: products, categories: productCategories } = remote.data ?? { items: [], categories: {} };
  const materials = [...new Set(products.map(product => product.material).filter(Boolean))];
  const favoriteDisabled = favoriteState.loading || Boolean(favoriteState.error) || favoriteState.pending;

  const matches = filterCatalog(products, productCategories, filters).filter(product =>
    (!material || product.material === material) && (!savedOnly || isFavorite(favorites, product))
  );

  function updateFilter(name, value) {
    setFilters(previous => ({ ...previous, [name]: value }));
  }

  function reset() {
    setFilters(initialFilters);
    setMaterial('');
    setSavedOnly(false);
  }

  async function updateFavorite(product) {
    const result = await toggle(product);
    if (!result) return;
    setFeedback(result);
    if (savedOnly && !result.error) savedCheckbox.current?.focus();
  }

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#fcf9f3] text-[#252a31] [font-family:IBM_Plex_Sans_Arabic,Tahoma,Arial,sans-serif] [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-tight [&_h1]:text-[#001637] md:[&_h1]:text-4xl [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#001637] [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#001637] [&_label]:font-semibold">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:p-2">تجاوز إلى المحتوى</a>
      <header
        className="sticky top-0 z-50 bg-[#172b4d] text-[#fcf9f3] shadow-sm"
        onKeyDown={event => {
          if (event.key === 'Escape' && menu) {
            document.getElementById(menu === 'tools' ? 'project-tools-button' : 'mobile-menu-button')?.focus();
            setMenu('');
          }
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-5">
            <a className="shrink-0" href="index.html">
              <img src={logo} width="805" height="338" className="h-10 w-auto max-w-[110px] object-contain" alt="حِرفة HIRFA، الرئيسية" />
            </a>
            <nav className="hidden items-center gap-4 text-sm lg:flex" aria-label="التنقّل الرئيسي">
              <a className="rounded px-2 py-1 text-[#d4c4b4] hover:text-white" href="services.html">الخدمات</a>
              <a className="rounded px-2 py-1 text-[#d4c4b4] hover:text-white" href="professionals.html">المهنيون والورش</a>
              <a className="rounded px-2 py-1 font-bold text-white" aria-current="page" href="products.html">المنتجات</a>
              <a className="rounded px-2 py-1 text-[#d4c4b4] hover:text-white" href="equipment.html">المعدات</a>
              <div className="relative">
                <button id="project-tools-button" type="button" className="flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[#d4c4b4] hover:text-white" aria-expanded={menu === 'tools'} aria-controls="project-tools" onClick={() => setMenu(menu === 'tools' ? '' : 'tools')}>
                  أدوات مشروعي <span aria-hidden="true">⌄</span>
                </button>
                <div id="project-tools" hidden={menu !== 'tools'} className="absolute start-0 top-full mt-2 w-48 rounded-lg bg-[#f1ede7] p-2 text-[#001637] shadow-lg">
                  <a className="block rounded px-3 py-2 hover:bg-black/5" href="inspiration.html">الإلهام والمعارض</a>
                  <a className="block rounded px-3 py-2 hover:bg-black/5" href="customize.html">التخصيص والتفصيل</a>
                  <a className="block rounded px-3 py-2 hover:bg-black/5" href="space-planner.html">تخطيط المساحة</a>
                  <a className="block rounded px-3 py-2 hover:bg-black/5" href="budget.html">الميزانية والتقدير</a>
                  <a className="block rounded px-3 py-2 hover:bg-black/5" href="request.html">تجهيز الطلب</a>
                </div>
              </div>
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-sm">
            <a className="flex min-h-10 items-center rounded-lg bg-white/10 px-2.5 hover:bg-white/20" href="my-space.html">مساحتي</a>
            <a className="flex min-h-10 items-center rounded-lg px-2 text-[#d4c4b4] hover:text-white" href="project-cart.html" aria-label="سلة المشروع">السلة</a>
            <button id="mobile-menu-button" className="flex min-h-10 items-center rounded-lg px-1.5 text-2xl lg:hidden" type="button" aria-label="القائمة" aria-expanded={menu === 'mobile'} aria-controls="mobile-menu" onClick={() => setMenu(menu === 'mobile' ? '' : 'mobile')}>☰</button>
          </div>
        </div>
        <nav id="mobile-menu" hidden={menu !== 'mobile'} className="absolute inset-x-0 top-full max-h-[70vh] space-y-1 overflow-auto border-t border-white/15 bg-[#172b4d] px-4 py-3 text-sm shadow-lg lg:hidden" aria-label="قائمة الجوال">
          <a className="block px-2 py-2" href="services.html">الخدمات</a>
          <a className="block px-2 py-2" href="professionals.html">المهنيون والورش</a>
          <a className="block px-2 py-2" aria-current="page" href="products.html">المنتجات</a>
          <a className="block px-2 py-2" href="equipment.html">المعدات</a>
          <p className="mt-2 border-t border-white/15 px-2 pt-2 font-semibold">أدوات مشروعي</p>
          <a className="block px-3 py-2" href="inspiration.html">الإلهام والمعارض</a>
          <a className="block px-3 py-2" href="customize.html">التخصيص والتفصيل</a>
          <a className="block px-3 py-2" href="space-planner.html">تخطيط المساحة</a>
          <a className="block px-3 py-2" href="budget.html">الميزانية والتقدير</a>
          <a className="block px-3 py-2" href="request.html">تجهيز الطلب</a>
        </nav>
      </header>
      <main id="main" className="flex-1">
        <section className="border-b border-[#d8d3c9] bg-[#f1ede7] py-9">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <h1>سوق المنتجات الحِرفية</h1>
            <p>استكشف قطعاً من الخشب والفخار والنحاس والمنسوجات، واختر ما يناسب مساحتك.</p>
          </div>
        </section>
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-5">
          <section className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-4" aria-label="البحث وتصفية المنتجات">
            <div className="grid gap-3 md:grid-cols-3 items-end">
              <label>بحث عن منتج
                <input className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="search" type="search" placeholder="اسم القطعة أو الورشة"
                  value={filters.search} onChange={event => updateFilter('search', event.target.value)} />
              </label>
              <label>الخامة
                <select className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="material" value={material} onChange={event => setMaterial(event.target.value)}>
                  <option value="">جميع الخامات</option>
                  {materials.map(name => <option key={name} value={name}>{name}</option>)}
                </select>
              </label>
              <label>الترتيب
                <select className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="sort" value={filters.sort} onChange={event => updateFilter('sort', event.target.value)}>
                  <option value="featured">ترتيب العرض</option>
                  <option value="asc">السعر من الأقل للأعلى</option>
                  <option value="desc">السعر من الأعلى للأقل</option>
                </select>
              </label>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Categories categories={productCategories} value={filters.category} label="تصنيف المنتجات"
                onChange={value => updateFilter('category', value)} />
              <label className="inline-flex items-center gap-2 text-sm text-[#172b4d]">
                <input className="size-4 accent-[#172b4d]" ref={savedCheckbox} id="saved-only" type="checkbox" disabled={favoriteDisabled} checked={savedOnly}
                  onChange={event => setSavedOnly(event.target.checked)} /> المفضلة فقط
              </label>
            </div>
          </section>
          <ApiStatus {...remote} label="المنتجات" />
          <ApiStatus {...favoriteState} label="المفضلة" />
          {!remote.loading && !remote.error && <Results count={matches.length} label="المنتجات المعروضة" reset={reset} feedback={feedback} />}
          <div id="catalog" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {matches.map(product => (
              <ProductCard key={product.id} product={product} saved={isFavorite(favorites, product)}
                disabled={favoriteDisabled} onFavorite={() => updateFavorite(product)} />
            ))}
          </div>
          <p id="empty" className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-6" hidden={remote.loading || Boolean(remote.error) || matches.length > 0}>
            لا توجد منتجات مطابقة. جرّب تغيير البحث أو الفلاتر.
          </p>
          <section className="rounded-xl bg-[#172b4d] text-[#fcf9f3] [&_h2]:text-[#fcf9f3] mt-8 p-6 flex flex-wrap items-center justify-between gap-4">
            <div><h2>تبحث عن قطعة بمقاسات أو خامات مخصصة؟</h2><p>صف القطعة والأبعاد التي تحتاجها.</p></div>
            <a className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#a14019] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#812901] disabled:cursor-wait disabled:opacity-60" href="customize.html">صمّم طلبك</a>
          </section>
        </div>
      </main>
      <footer className="w-full bg-[#f6f3ed] py-10 shadow-[0_-1px_8px_rgba(23,43,77,0.03)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <span className="text-xl font-bold text-[#001637]">حِرفة</span>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#44474e]" aria-label="روابط التذييل">
            <a className="hover:underline" href="services.html">الخدمات</a>
            <a className="hover:underline" href="professionals.html">الورش والحرفيون</a>
            <a className="hover:underline" href="budget.html">دليل الأسعار</a>
            <a className="hover:underline" href="request.html">تقديم طلب</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function Categories({ categories, value, onChange, label }) {
  return (
    <div className="flex flex-wrap gap-2" id="categories" role="group" aria-label={label}>
      {Object.entries({ '': 'الكل', ...categories }).map(([key, name]) => (
        <button key={key} type="button" className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e4d3c3] px-3 py-2 text-center text-sm font-semibold text-[#172b4d] hover:bg-[#ded1c4] aria-pressed:bg-[#172b4d] aria-pressed:text-white" aria-pressed={key === value}
          onClick={() => onChange(key)}>{name}</button>
      ))}
    </div>
  );
}

function Results({ count, label, reset, feedback }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 my-4">
        <p id="count" role="status">{label}: {count.toLocaleString('ar-PS')}</p>
        <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e4d3c3] px-3 py-2 text-center text-sm font-semibold text-[#172b4d] hover:bg-[#ded1c4] aria-pressed:bg-[#172b4d] aria-pressed:text-white" id="reset" type="button" onClick={reset}>إعادة ضبط الفلاتر</button>
      </div>
      <Feedback value={feedback} />
    </>
  );
}

function Feedback({ value, id = 'feedback' }) {
  return <p id={id} className="text-sm text-[#214b3b] not-empty:mb-2 data-[error]:text-[#96351d]" role="status" data-error={value?.error ? '' : undefined}>{value?.text}</p>;
}

function ApiStatus({ loading, error, retry, label = 'البيانات' }) {
  if (loading) return <p className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-4" role="status">جارٍ تحميل {label}…</p>;
  if (!error) return null;
  return (
    <div className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-4" role="alert">
      <p>تعذّر تحميل {label}. تأكد إن سيرفر الـAPI شغّال.</p>
      <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e4d3c3] px-3 py-2 text-center text-sm font-semibold text-[#172b4d] hover:bg-[#ded1c4] aria-pressed:bg-[#172b4d] aria-pressed:text-white mt-2" type="button" onClick={retry}>حاول مرة ثانية</button>
    </div>
  );
}
