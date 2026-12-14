import { ApiStatus } from "./Services.jsx";
import { ActionMessage, Icon, PageIntro, ProjectLayout, ProjectProgress, primaryButton, quietButton } from "./ProjectCart.jsx";
import { apiImage, favoriteLink, favoriteTypes, money, projectLink, projectProgress, summarize, useMySpace } from "../js/my-space.js";

const tabs = [
  { id: "projects", label: "مشاريعي", icon: "folder_shared" },
  { id: "favorites", label: "المفضلة", icon: "favorite" },
  { id: "inspiration", label: "لوحة الإلهام", icon: "photo_library" }
];

function ProjectCard({ project, page }) {
  const progress = projectProgress(project);
  const summary = summarize(project.items ?? []);
  return (
    <article className="rounded-xl bg-surface-container p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-headline-md text-primary">{project.title}</h2>
          {project.notes && <p className="mt-1 text-body-sm text-on-surface-variant">{project.notes}</p>}
        </div>
        <span className="rounded-full bg-secondary-fixed px-3 py-1 text-label-md text-on-secondary-fixed-variant">
          {progress.percent === 100 ? "مكتمل" : progress.done ? "قيد المتابعة" : "مخطط"}
        </span>
      </div>
      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-surface-container-low p-3">
          <p className="text-label-sm text-on-surface-variant">الإنجاز</p>
          <ProjectProgress label="نسبة الإنجاز" percent={progress.percent} />
          <p className="text-label-md text-primary">{progress.done} من {progress.total} مهام</p>
        </div>
        <div className="rounded-lg bg-surface-container-low p-3">
          <p className="text-label-sm text-on-surface-variant">مجموع البنود المسعّرة</p>
          <p className="text-label-lg text-primary">{money(summary.total)}</p>
        </div>
        <div className="rounded-lg bg-surface-container-low p-3">
          <p className="text-label-sm text-on-surface-variant">حد الميزانية</p>
          <p className="text-label-lg text-primary">{money(project.budgetLimit ?? project.budget?.limit ?? 0)}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <a className={primaryButton} href={projectLink(project.id)}>فتح تفاصيل المشروع <Icon name="arrow_back" /></a>
        <button type="button" className={quietButton} disabled={page.action.pending} onClick={() => page.remove(project)}>حذف المشروع</button>
      </div>
    </article>
  );
}

function FavoriteCard({ item, page }) {
  const image = apiImage(page.imageFor(item));
  const type = favoriteTypes[item.type];
  return (
    <article className="overflow-hidden rounded-xl bg-surface-container shadow-sm">
      <div className="flex h-37 items-center justify-center overflow-hidden bg-surface-container-high text-primary">
        {image ? <img src={image} alt="" className="h-full w-full object-cover" /> : <Icon name={type.icon} />}
      </div>
      <div className="space-y-3 p-4">
        <span className="text-label-sm text-secondary">{type.label}</span>
        <h2 className="text-headline-sm text-primary">{item.name}</h2>
        <div className="flex flex-wrap gap-2">
          <a className={quietButton} href={favoriteLink(item)}>فتح</a>
          <button type="button" className={quietButton} disabled={page.action.pending} onClick={() => page.remove(item)}>إزالة المحفوظ</button>
        </div>
      </div>
    </article>
  );
}

export default function MySpace() {
  const page = useMySpace();
  return (
    <ProjectLayout section="مساحتي">
      <PageIntro title="لوحة المشاريع والمحفوظات" description="تابع مشاريعك وارجع للمختصين والمنتجات والأفكار اللي حفظتها.">
        <a className={primaryButton} href="project-cart.html"><Icon name="shopping_bag" /> انتقل إلى السلة</a>
      </PageIntro>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-surface-container p-3">
        <div className="flex flex-wrap gap-2" aria-label="أقسام مساحتي">
          {tabs.map(tab => (
            <button key={tab.id} type="button" onClick={() => page.chooseTab(tab.id)} aria-pressed={page.tab === tab.id}
              disabled={page.action.pending} className={quietButton + " aria-pressed:bg-primary-container aria-pressed:text-white"}>
              <Icon name={tab.icon} />{tab.label} ({page.counts[tab.id]})
            </button>
          ))}
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <input type="search" className="min-w-0 flex-1 rounded-lg border border-outline-variant bg-white px-3 py-2 text-body-sm"
            aria-label="بحث في القسم" placeholder="ابحث بالاسم" value={page.query} onChange={event => page.setQuery(event.target.value)} />
          {page.tab === "favorites" && (
            <select className="max-w-full rounded-lg border border-outline-variant bg-white px-3 py-2 text-body-sm"
              aria-label="تصفية المفضلة" value={page.filter} onChange={event => page.setFilter(event.target.value)}>
              <option value="all">كل الأنواع</option>
              <option value="provider">مختصون وورش</option>
              <option value="product">منتجات</option>
              <option value="equipment">معدات</option>
            </select>
          )}
        </div>
      </div>
      <ApiStatus request={page.currentRequest} label="المحفوظات" />
      <div className="my-3"><ActionMessage action={page.action} /></div>
      {page.currentRequest.data && page.visibleItems.length === 0 && (
        <section className="rounded-xl bg-surface-container p-8 text-center">
          <h2 className="mb-3 text-headline-sm text-primary">{page.list.length ? "ما في نتائج مطابقة" : "القسم فارغ"}</h2>
          {page.list.length === 0 && (
            <button type="button" className={primaryButton} disabled={page.action.pending} onClick={page.loadExample}>
              {page.tab === "projects" ? "ابدأ من قالب مشروع" : "احفظ أحد المقترحات"}
            </button>
          )}
        </section>
      )}
      <div className={page.tab === "projects" ? "space-y-4" : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
        {page.visibleItems.map(item => page.tab === "projects"
          ? <ProjectCard key={item.id} project={item} page={page} />
          : <FavoriteCard key={item.type + "-" + item.id} item={item} page={page} />)}
      </div>
    </ProjectLayout>
  );
}
