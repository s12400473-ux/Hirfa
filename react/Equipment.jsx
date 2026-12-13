import { useEffect, useRef, useState } from 'react';
import { addRental, filterCatalog, initialFilters, loadEquipment, money, useApi, validCount } from './equipment.js';
import logo from './images/hirfa-logo.png';

function EquipmentCard({ item, category, onDetails }) {
  return (
    <article className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm overflow-hidden flex flex-col">
      <div className="p-4 flex flex-col flex-1 gap-3">
        {item.image && (
          <div className="relative aspect-[4/3] overflow-hidden bg-[#e4d3c3] [&_img]:size-full [&_img]:object-cover rounded-lg">
            <img src={item.image} alt={item.name} loading="lazy" />
            {item.city && <span className="absolute start-2 top-2 max-w-3/4 rounded bg-[#172b4d] px-2 py-1 text-xs text-white">{item.city}</span>}
          </div>
        )}
        <div className="flex flex-wrap gap-2 items-baseline justify-between">
          <h3>{item.name}</h3><strong className="whitespace-nowrap font-bold text-[#a14019]">{money(item.unitPrice)} / يوم</strong>
        </div>
        <p className="text-sm font-semibold text-[#a14019]">{category}</p>
        <p className="text-sm leading-relaxed text-[#44474e]">{item.description}</p>
        <div className="mt-auto pt-2">
          <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#a14019] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#812901] disabled:cursor-wait disabled:opacity-60" type="button" onClick={onDetails}>التفاصيل وحساب التكلفة</button>
        </div>
      </div>
    </article>
  );
}

function RentalDialog({ item, onClose }) {
  const [days, setDays] = useState('1');
  const [quantity, setQuantity] = useState('1');
  const [feedback, setFeedback] = useState(null);
  const [pending, setPending] = useState(false);
  const dialog = useRef(null);
  const daysInput = useRef(null);
  const valid = validCount(days) && validCount(quantity);

  useEffect(() => {
    dialog.current.showModal();
    daysInput.current.focus();
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (!valid || pending) return;
    setPending(true);
    setFeedback(await addRental(item, Number(quantity), Number(days)));
    setPending(false);
  }

  return (
    <dialog className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-[520px] overflow-auto rounded-xl border border-[#d8d3c9] bg-[#f2eee7] p-5 text-[#252a31] shadow-xl backdrop:bg-[#172b4d]/70" ref={dialog} id="rental" aria-labelledby="equipment-title" onClose={onClose}>
      <div className="flex items-start gap-3 justify-between">
        <h2 id="equipment-title">{item.name}</h2>
        <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e4d3c3] px-3 py-2 text-center text-sm font-semibold text-[#172b4d] hover:bg-[#ded1c4] aria-pressed:bg-[#172b4d] aria-pressed:text-white" type="button" id="close" onClick={() => dialog.current.close()}>إغلاق</button>
      </div>
      <p className="mt-2">{item.description}</p>
      <p className="flex flex-wrap justify-between gap-3 rounded-lg bg-[#e4d3c3] font-semibold p-3 mt-4">الأجرة اليومية <strong className="whitespace-nowrap font-bold text-[#a14019]">{money(item.unitPrice)}</strong></p>
      <form id="rental-form" className="grid gap-4 mt-4" onSubmit={submit} onChange={() => setFeedback(null)}>
        <div className="grid gap-3 grid-cols-2">
          <label>عدد الأيام
            <input className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" ref={daysInput} id="days" type="number" min="1" max="999" step="1" required
              value={days} onChange={event => setDays(event.target.value)} />
          </label>
          <label>عدد القطع
            <input className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="quantity" type="number" min="1" max="999" step="1" required
              value={quantity} onChange={event => setQuantity(event.target.value)} />
          </label>
        </div>
        <p className="rounded-lg bg-[#e4d3c3] p-3 flex justify-between gap-4 font-semibold text-[#172b4d]">الإجمالي التقديري
          <output id="total" htmlFor="days quantity">
            {valid ? money(item.unitPrice * Number(days) * Number(quantity)) : '—'}
          </output>
        </p>
        <button className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#a14019] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#812901] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={pending}>{pending ? 'جارٍ الحفظ…' : 'أضف تقدير الاستئجار للسلة'}</button>
        <Feedback id="rental-feedback" value={feedback} />
      </form>
    </dialog>
  );
}

export default function Equipment() {
  const [menu, setMenu] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [selected, setSelected] = useState(null);
  const remote = useApi(loadEquipment);
  const { items: equipment, categories } = remote.data ?? { items: [], categories: {} };
  const matches = filterCatalog(equipment, categories, filters);

  function updateFilter(name, value) {
    setFilters(previous => ({ ...previous, [name]: value }));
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
              <a className="rounded px-2 py-1 text-[#d4c4b4] hover:text-white" href="products.html">المنتجات</a>
              <a className="rounded px-2 py-1 font-bold text-white" aria-current="page" href="equipment.html">المعدات</a>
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
          <a className="block px-2 py-2" aria-current="page" href="equipment.html">المعدات</a>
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
            <p className="text-sm font-semibold text-[#a14019]">حساب تقديري للمعدات والأدوات</p>
            <h1>استئجار المعدات والأدوات</h1>
            <p>اختر المعدات المناسبة واحسب تكلفتها حسب عدد الأيام والقطع.</p>
          </div>
        </section>
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-5">
          <p className="rounded-lg border-s-4 border-[#c65b32] bg-[#f7e8dc] px-4 py-2 text-sm text-[#793216] mb-4">تكلفة الاستئجار تُحسب حسب عدد الأيام والقطع وتُضاف إلى سلة المشروع.</p>
          <section className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-4" aria-label="تصفية المعدات">
            <div className="grid gap-3 sm:grid-cols-2 items-end">
              <label>بحث عن معدّة
                <input className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="search" type="search" placeholder="اسم المعدّة أو الموديل" value={filters.search}
                  onChange={event => updateFilter('search', event.target.value)} />
              </label>
              <label>ترتيب الأجرة اليومية
                <select className="mt-1 block w-full min-w-0 rounded-lg border border-[#a89a8e] bg-[#fffcf7] px-3 py-2 font-normal text-[#252a31]" id="sort" value={filters.sort} onChange={event => updateFilter('sort', event.target.value)}>
                  <option value="featured">ترتيب العرض</option>
                  <option value="asc">من الأقل للأعلى</option>
                  <option value="desc">من الأعلى للأقل</option>
                </select>
              </label>
            </div>
            <div className="mt-4">
              <Categories categories={categories} value={filters.category} label="تصنيف المعدات"
                onChange={value => updateFilter('category', value)} />
            </div>
          </section>
          <ApiStatus {...remote} label="المعدات" />
          {!remote.loading && !remote.error && <Results count={matches.length} label="المعدات المعروضة" reset={() => setFilters(initialFilters)} />}
          <div id="catalog" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map(item => <EquipmentCard key={item.id} item={item} category={categories[item.category]} onDetails={() => setSelected(item)} />)}
          </div>
          <p id="empty" className="rounded-xl border border-[#d8d3c9] bg-[#f1ede7] shadow-sm p-6" hidden={remote.loading || Boolean(remote.error) || matches.length > 0}>
            لا توجد معدات مطابقة. جرّب تغيير البحث أو التصنيف.
          </p>
        </div>
        {selected && <RentalDialog item={selected} onClose={() => setSelected(null)} />}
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
