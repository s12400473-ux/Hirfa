import { useEffect, useState } from 'react';
import { addToCart, detailsUrl, isFavorite, loadProduct, money, useApi, useFavorites, validCount } from './product-details.js';
import logo from './images/hirfa-logo.png';

function Product({ item, related }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState('1');
  const [selection, setSelection] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [pending, setPending] = useState(false);
  const favoriteState = useFavorites();
  const { favorites, toggle } = favoriteState;
  const saved = isFavorite(favorites, item);
  const options = item.options ?? [];
  const unitPrice = item.unitPrice;

  useEffect(() => {
    document.title = item.name + ' | حِرفة';
  }, [item.name]);

  async function submit(event) {
    event.preventDefault();
    if (!validCount(quantity) || pending) return;
    const selectedOptions = Object.fromEntries(options.map(option => [
      option.id, selection[option.id] ?? option.values[0]
    ]));
    setPending(true);
    setFeedback(await addToCart('product', item, Number(quantity), 1, unitPrice, selectedOptions));
    setPending(false);
  }

  async function updateFavorite() {
    const result = await toggle(item);
    if (result) setFeedback(result);
  }

  return (
    <div id="product">
      <div className="grid-cols-1 min-[850px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] mt-4 grid gap-5">
        <section aria-label="صور المنتج">
          {item.images[imageIndex] && <img id="hero-image" className="aspect-[4/3] w-full rounded-xl bg-[#e4d3c3] object-cover" src={item.images[imageIndex]} alt={item.name} />}
          <div id="gallery" className="flex flex-wrap gap-2 mt-3">
            {item.images.length > 1 && item.images.map((src, index) => (
              <button key={src} type="button" className="w-16 cursor-pointer overflow-hidden rounded-lg border-2 border-transparent aria-pressed:border-[#172b4d] [&_img]:aspect-square [&_img]:object-cover sm:w-20" aria-label={'عرض الصورة ' + (index + 1)}
                aria-pressed={imageIndex === index} onClick={() => setImageIndex(index)}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-5">
          {item.material && <p id="badge" className="text-sm font-semibold text-[#a14019]">{item.material}</p>}
          <h1 id="title" className="mt-2">{item.name}</h1>
          <p className="mt-2">{item.description}</p>
          {item.workshop && <p className="rounded-lg bg-[#e4d3c3] p-3 mt-4">صنع بواسطة {item.workshop}</p>}
          <p className="flex flex-wrap justify-between gap-3 rounded-lg bg-[#e4d3c3] font-semibold mt-4 p-3">سعر القطعة <strong id="price" className="whitespace-nowrap font-bold text-[#a14019]">{money(unitPrice)}</strong></p>
          <form id="product-form" className="mt-4 grid gap-4" onSubmit={submit} onChange={() => setFeedback(null)}>
            {options.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {options.map(option => (
                  <label key={option.id}>{option.name}
                    <select className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id={option.id} value={selection[option.id] ?? option.values[0]}
                      onChange={event => {
                        const value = event.target.value;
                        setSelection(previous => ({ ...previous, [option.id]: value }));
                      }}>
                      {option.values.map(value => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                ))}
              </div>
            )}
            <label>الكمية
              <input className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="quantity" type="number" min="1" max="999" step="1" required
                value={quantity} onChange={event => setQuantity(event.target.value)} />
            </label>
            <p className="rounded-lg bg-[#e4d3c3] p-3 flex justify-between gap-4 font-semibold text-[#172b4d]">الإجمالي
              <output id="total" htmlFor="quantity">
                {validCount(quantity) ? money(unitPrice * Number(quantity)) : '—'}
              </output>
            </p>
            <div className="flex flex-wrap gap-2">
              <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#a14019] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#812901] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={pending}>{pending ? 'جارٍ الحفظ…' : 'أضف إلى سلة المشروع'}</button>
              <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#172b4d] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#001637] disabled:cursor-wait disabled:opacity-60" type="button" id="favorite" aria-pressed={saved}
                disabled={favoriteState.loading || Boolean(favoriteState.error) || favoriteState.pending} onClick={updateFavorite}>{saved ? 'إزالة من المفضلة' : 'احفظ في المفضلة'}</button>
            </div>
            <Feedback value={feedback} />
            <ApiStatus {...favoriteState} label="المفضلة" />
          </form>
        </section>
      </div>
      {related.length > 0 && <section className="mt-8">
        <h2 className="mb-3">قطع أخرى من السوق</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map(other => (
            <article key={other.id} className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm overflow-hidden flex flex-col">
              <a href={detailsUrl(other)}>
                {other.images[0] && <div className="relative aspect-[4/3] overflow-hidden bg-[#e4d3c3] [&_img]:size-full [&_img]:object-cover"><img src={other.images[0]} alt="" loading="lazy" /></div>}
                <div className="p-4"><h3>{other.name}</h3><strong className="whitespace-nowrap font-bold text-[#a14019]">{money(other.unitPrice)}</strong></div>
              </a>
            </article>
          ))}
        </div>
      </section>}
    </div>
  );
}

export default function ProductDetails() {
  const [menu, setMenu] = useState('');
  const id = new URLSearchParams(window.location.search).get('id') ?? 'prod-01';
  const remote = useApi(loadProduct, id || " ");
  const missing = remote.error?.status === 404;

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
              <a className="rounded px-2 py-1 font-bold text-white" href="products.html">المنتجات</a>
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
          <a className="block px-2 py-2" href="products.html">المنتجات</a>
          <a className="block px-2 py-2" href="equipment.html">المعدات</a>
          <p className="mt-2 border-t border-white/15 px-2 pt-2 font-semibold">أدوات مشروعي</p>
          <a className="block px-3 py-2" href="inspiration.html">الإلهام والمعارض</a>
          <a className="block px-3 py-2" href="customize.html">التخصيص والتفصيل</a>
          <a className="block px-3 py-2" href="space-planner.html">تخطيط المساحة</a>
          <a className="block px-3 py-2" href="budget.html">الميزانية والتقدير</a>
          <a className="block px-3 py-2" href="request.html">تجهيز الطلب</a>
        </nav>
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl px-4 sm:px-6 flex-1 py-5">
        <p className="text-sm text-[#44474e] [&_a]:font-semibold [&_a]:text-[#172b4d] [&_a]:hover:underline"><a href="products.html">سوق المنتجات</a> / تفاصيل المنتج</p>
        {remote.data && <Product key={id} {...remote.data} />}
        {!missing && <ApiStatus {...remote} label="تفاصيل المنتج" />}
        {missing && (
          <section id="missing" className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-6 mt-4">
            <h1>المنتج غير موجود</h1>
            <a className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#a14019] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#812901] disabled:cursor-wait disabled:opacity-60 mt-4" href="products.html">العودة إلى السوق</a>
          </section>
        )}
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
