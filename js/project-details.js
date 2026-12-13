import { useState } from "react";
import { useMockApi } from "./services.js";
import { createId, projectLink, projectProgress, request, summarize, useAction } from "./project-cart.js";
import { createExampleProject } from "./my-space.js";

export { groups, lineTotal, money } from "./project-cart.js";

const defaultChecklist = [
  { id: "accept-01", title: "مطابقة المقاسات والمواصفات", done: false },
  { id: "accept-02", title: "فحص الخامة والتشطيب", done: false },
  { id: "accept-03", title: "مراجعة البنود قبل الاستلام", done: false }
];

function makeForm(project) {
  return {
    title: project.title ?? "",
    notes: project.notes ?? "",
    budgetLimit: String(project.budgetLimit ?? project.budget?.limit ?? ""),
    tasks: project.tasks ?? [],
    checklist: project.checklist ?? defaultChecklist
  };
}

export function useProjectDetails() {
  const id = new URLSearchParams(window.location.search).get("id");
  const resource = useMockApi(id ? "/projects/" + encodeURIComponent(id) : "/projects");
  const project = id ? resource.data : resource.data?.[0];
  const [edits, setEdits] = useState(null);
  const [taskTitle, setTaskTitle] = useState("");
  const action = useAction();
  const baseForm = project ? makeForm(project) : null;
  const form = edits ?? baseForm;
  const summary = summarize(project?.items ?? []);
  const progress = projectProgress(form ?? {});

  function changeField(event) {
    const { name, value } = event.target;
    setEdits(previous => ({ ...(previous ?? baseForm), [name]: value }));
  }

  function toggleEntry(field, id) {
    setEdits(previous => {
      const current = previous ?? baseForm;
      return { ...current, [field]: current[field].map(item => item.id === id ? { ...item, done: !item.done } : item) };
    });
  }

  function addTask(event) {
    event.preventDefault();
    const title = taskTitle.trim();
    if (!title) return;
    const task = { id: createId("task"), title, done: false };
    setEdits(previous => {
      const current = previous ?? baseForm;
      return { ...current, tasks: [...current.tasks, task] };
    });
    setTaskTitle("");
  }

  function save(event) {
    event.preventDefault();
    return action.run(async () => {
      const title = form.title.trim();
      const budgetLimit = Number(form.budgetLimit);
      if (!title) throw new Error("اكتب اسم المشروع.");
      if (form.budgetLimit.trim() === "" || !Number.isFinite(budgetLimit) || budgetLimit < 0) {
        throw new Error("أدخل مبلغًا صحيحًا للميزانية.");
      }
      const status = progress.percent === 100 ? "completed" : progress.done ? "in-progress" : "planned";
      const updated = await request("/projects/" + encodeURIComponent(project.id), "PATCH", { ...form, title, budgetLimit, status });
      resource.setData(data => id ? updated : data.map(item => item.id === project.id ? updated : item));
      setEdits(null);
      return "تم حفظ تعديلات المشروع.";
    });
  }

  function loadExample() {
    return action.run(async () => {
      const example = await createExampleProject();
      window.location.assign(projectLink(example.id));
    });
  }

  function printProject() {
    window.print();
  }

  return { resource, project, form, edits, taskTitle, setTaskTitle, action, summary, progress, changeField, toggleEntry, addTask, save, loadExample, printProject };
}
