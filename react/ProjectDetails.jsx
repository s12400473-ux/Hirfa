import { ApiStatus } from "./Services.jsx";
import { ActionMessage, Icon, PageIntro, ProjectLayout, ProjectProgress, primaryButton, quietButton } from "./ProjectCart.jsx";
import { groups, lineTotal, money, useProjectDetails } from "../js/project-details.js";

const card = "rounded-xl bg-surface-container p-5 print:border print:bg-white";
const fieldClass = "w-full min-w-0 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-body-md";

function ProjectOverview({ project, total, unpriced }) {
  const specs = project.draft?.specifications;
  const plan = project.plan;
  const labeledSpecs = [
    ["العرض", specs?.widthCm && specs.widthCm + " سم"],
    ["العمق", specs?.depthCm && specs.depthCm + " سم"],
    ["الارتفاع", specs?.heightCm && specs.heightCm + " سم"],
    ["الخامة", specs?.material],
    ["تشطيب الحواف", specs?.edge]
  ].filter(([, value]) => value);
  return (
    <div className="space-y-5">
      <section className={card}>
        <h2 className="mb-3 flex items-center gap-2 text-headline-sm text-primary"><Icon name="checklist_rtl" />بنود المشروع</h2>
        {(project.items ?? []).length ? (
          <table className="w-full table-fixed text-right text-body-sm sm:table-auto [&_td]:wrap-anywhere [&_td]:p-2 [&_th]:p-2 sm:[&_td]:p-3 sm:[&_th]:p-3">
            <thead className="bg-surface-container-high text-primary">
              <tr><th className="w-1/2 sm:w-auto">البند</th><th>الكمية</th><th>المجموع</th></tr>
            </thead>
            <tbody>
              {project.items.map(item => {
                const price = lineTotal(item);
                return (
                  <tr key={item.id} className="border-b border-outline-variant/45">
                    <td>
                      <span className="block font-semibold">{item.name}</span>
                      <span className="text-label-sm text-on-surface-variant">{groups.find(group => group.type === item.type)?.title}</span>
                    </td>
                    <td>{item.quantity ?? 1}{item.type === "equipment" && " × " + (item.days ?? 1) + " يوم"}</td>
                    <td>{price === null ? "يحتاج تسعير" : money(price)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : <p className="text-body-sm text-on-surface-variant">ما في بنود محفوظة لهذا المشروع.</p>}
        <div className="mt-4 flex items-center justify-between font-semibold text-primary">
          <span>مجموع البنود المسعّرة</span><span>{money(total)}</span>
        </div>
        {unpriced > 0 && <p className="mt-2 text-body-sm text-secondary">{unpriced} بند يحتاج تسعير.</p>}
      </section>

      {(labeledSpecs.length > 0 || plan?.roomWidthCm) && (
        <section className={card}>
          <h2 className="mb-3 flex items-center gap-2 text-headline-sm text-primary"><Icon name="architecture" />المواصفات والمساحة</h2>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {labeledSpecs.map(([label, value]) => (
              <div key={label} className="rounded-lg bg-surface-container-low p-3"><dt className="text-label-sm">{label}</dt><dd className="font-semibold">{value}</dd></div>
            ))}
            {plan?.roomWidthCm && (
              <div className="rounded-lg bg-surface-container-low p-3">
                <dt className="text-label-sm">أبعاد الغرفة</dt><dd className="font-semibold">{plan.roomWidthCm} × {plan.roomDepthCm} سم</dd>
              </div>
            )}
          </dl>
        </section>
      )}
    </div>
  );
}

function CheckList({ title, items, onChange, children }) {
  return (
    <section className={card}>
      <h2 className="mb-3 text-headline-sm text-primary">{title}</h2>
      {items.length === 0 && <p className="text-body-sm text-on-surface-variant">ما في مهام مضافة.</p>}
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item.id}>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-surface-container-low p-2.5 text-body-sm">
              <input type="checkbox" className="h-4 w-4 accent-primary" checked={item.done === true} onChange={() => onChange(item.id)} />
              <span>{item.title}</span>
            </label>
          </li>
        ))}
      </ul>
      {children}
    </section>
  );
}

export default function ProjectDetails() {
  const page = useProjectDetails();
  return (
    <ProjectLayout section="تفاصيل مشروعي">
      <PageIntro title={page.project ? page.project.title : "تفاصيل مشروعي"}>
        <div className="flex gap-2 print:hidden">
          <a className={quietButton} href="my-space.html">رجوع لمساحتي</a>
          {page.project && <button type="button" className={quietButton} onClick={page.printProject}>طباعة المشروع</button>}
        </div>
      </PageIntro>
      <ApiStatus request={page.resource} label="المشروع" />
      <div className="my-3 print:hidden"><ActionMessage action={page.action} /></div>
      {page.resource.data && !page.project && (
        <section className={card + " text-center"}>
          <h2 className="mb-3 text-headline-sm text-primary">ما في مشاريع محفوظة</h2>
          <button className={primaryButton} type="button" disabled={page.action.pending} onClick={page.loadExample}>ابدأ من قالب مشروع</button>
        </section>
      )}
      {page.project && (
        <>
          <section className={card + " mb-5"}>
            <div className="mb-2 flex items-center justify-between gap-4">
              <h2 className="flex items-center gap-2 text-headline-sm text-primary"><Icon name="task_alt" />مؤشر الإنجاز الكلي</h2>
              <strong data-testid="project-progress" className="text-headline-sm text-secondary">{page.progress.percent}%</strong>
            </div>
            <ProjectProgress label="نسبة الإنجاز الكلي" percent={page.progress.percent} />
            <p className="mt-2 text-body-sm text-on-surface-variant">{page.progress.done} من {page.progress.total} مهام مكتملة</p>
          </section>
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <ProjectOverview project={page.project} total={page.summary.total} unpriced={page.summary.unpriced} />
            <fieldset className="min-w-0 space-y-5" disabled={page.action.pending}>
              <CheckList title="مهام المشروع" items={page.form.tasks} onChange={id => page.toggleEntry("tasks", id)}>
                <form noValidate className="mt-3 flex gap-2 print:hidden" onSubmit={page.addTask}>
                  <input className={fieldClass} aria-label="مهمة جديدة" placeholder="مهمة جديدة"
                    value={page.taskTitle} onChange={event => page.setTaskTitle(event.target.value)} />
                  <button type="submit" className={quietButton} disabled={!page.taskTitle.trim()}>إضافة</button>
                </form>
              </CheckList>
              <CheckList title="قائمة الاستلام وفحص الجودة" items={page.form.checklist} onChange={id => page.toggleEntry("checklist", id)} />
            </fieldset>
          </div>
          <section className={card + " mt-5"}>
            <h2 className="mb-4 flex items-center gap-2 text-headline-sm text-primary"><Icon name="folder_shared" />بيانات المشروع وملاحظاتي</h2>
            <form noValidate onSubmit={page.save}>
              <fieldset className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2" disabled={page.action.pending}>
                <label className="block space-y-1 text-label-lg">
                  اسم المشروع
                  <input className={fieldClass} name="title" value={page.form.title} onChange={page.changeField} />
                </label>
                <label className="block space-y-1 text-label-lg">
                  حد الميزانية (₪)
                  <input className={fieldClass} name="budgetLimit" type="number" min="0" step="0.01" value={page.form.budgetLimit} onChange={page.changeField} />
                </label>
                <label className="col-span-full block space-y-1 text-label-lg">
                  ملاحظات المشروع
                  <textarea className={fieldClass + " block min-h-25 print:hidden"} name="notes" rows="3" value={page.form.notes} onChange={page.changeField} />
                  <span className="hidden whitespace-pre-wrap print:block">{page.form.notes || "—"}</span>
                </label>
                <div className="col-span-full flex flex-wrap items-center gap-3 print:hidden">
                  <button className={primaryButton} type="submit" disabled={!page.edits || page.action.pending}>حفظ التعديلات</button>
                  {page.edits && <span className="text-body-sm text-on-surface-variant">في تعديلات بانتظار الحفظ.</span>}
                </div>
              </fieldset>
            </form>
          </section>
        </>
      )}
    </ProjectLayout>
  );
}
