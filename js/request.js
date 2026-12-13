import { useEffect, useState } from "react";

const STORAGE_KEY = "hirfa.v1.draft";

// قراءة المسودة بأمان مع السماح بفتح الصفحة دون بيانات سابقة.
function readDraft() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    const parsed = value ? JSON.parse(value) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    console.error("تعذرت قراءة مسودة الطلب:", error);
    return {};
  }
}

// تحديث مفتاح المسودة فقط، مع الاحتفاظ بالحقول التي أنشأتها صفحات أخرى.
function mergeDraft(changes) {
  try {
    const latest = readDraft();
    const next = {
      ...latest,
      ...changes,
      specifications: {
        ...(latest.specifications || {}),
        ...(changes.specifications || {}),
      },
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch (error) {
    console.error("تعذر حفظ مسودة الطلب:", error);
    return false;
  }
}

// Hook لإدارة الحقول والتحقق والمعاينة والحفظ المحلي.
export function useRequest() {
  const [saved] = useState(readDraft);
  const oldSpecs = saved.specifications || {};
  const [title, setTitle] = useState(saved.title || "");
  const [city, setCity] = useState(saved.city || "");
  const [desiredDate, setDesiredDate] = useState(oldSpecs.desiredDate || "");
  const [budget, setBudget] = useState(saved.budget ?? "");
  const [widthCm, setWidthCm] = useState(oldSpecs.widthCm ?? "");
  const [depthCm, setDepthCm] = useState(oldSpecs.depthCm ?? "");
  const [material, setMaterial] = useState(oldSpecs.material || "");
  const [notes, setNotes] = useState(saved.notes || "");
  const [scope, setScope] = useState(saved.scope || "direct");
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [showReview, setShowReview] = useState(false);

  // إنشاء روابط مؤقتة للصور وإزالتها عند تغيير الملفات أو مغادرة الصفحة.
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  function selectImages(event) {
    const selected = Array.from(event.target.files || []);
    const valid = selected.filter((file) => ["image/jpeg", "image/png"].includes(file.type) && file.size <= 10 * 1024 * 1024);
    setFiles(valid);
    setMessage(valid.length < selected.length ? "تم تجاهل الملفات غير المدعومة أو التي يزيد حجمها على 10MB." : "");
  }

  // فحص الحقول الأساسية قبل إظهار شاشة المراجعة.
  function validate() {
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = "اكتب وصفاً مختصراً للاحتياج.";
    if (!city.trim()) nextErrors.city = "أدخل المدينة أو المنطقة.";
    if (!desiredDate) nextErrors.desiredDate = "حدد الموعد المطلوب.";
    if (budget === "" || !Number.isFinite(Number(budget)) || Number(budget) <= 0) nextErrors.budget = "أدخل ميزانية أكبر من صفر.";
    if (!widthCm || !Number.isFinite(Number(widthCm)) || Number(widthCm) <= 0) nextErrors.widthCm = "أدخل عرضاً صحيحاً بالسنتيمتر.";
    if (!depthCm || !Number.isFinite(Number(depthCm)) || Number(depthCm) <= 0) nextErrors.depthCm = "أدخل عمقاً صحيحاً بالسنتيمتر.";
    if (!material) nextErrors.material = "اختر الخامة المطلوبة.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function openReview() {
    if (validate()) {
      setShowReview(true);
      setMessage("");
    } else {
      setShowReview(false);
      setMessage("يرجى استكمال الحقول المطلوبة قبل مراجعة الطلب.");
    }
  }

  // الحفظ الجزئي مسموح؛ الحقول الفارغة لا تمسح قيماً موجودة في المسودة السابقة.
  function saveDraft() {
    const current = readDraft();
    const specifications = {};
    if (widthCm !== "") specifications.widthCm = Number(widthCm);
    if (depthCm !== "") specifications.depthCm = Number(depthCm);
    if (material) specifications.material = material;
    if (desiredDate) specifications.desiredDate = desiredDate;

    const changes = {
      ...(title.trim() ? { title: title.trim() } : {}),
      ...(city.trim() ? { city: city.trim() } : {}),
      ...(budget !== "" && Number.isFinite(Number(budget)) ? { budget: Number(budget) } : {}),
      ...(notes.trim() ? { notes: notes.trim() } : {}),
      scope,
      specifications,
    };
    const success = mergeDraft(changes);
    setMessage(success ? "حُفظت المسودة محلياً على هذا الجهاز. لم يتم إرسال الطلب." : "تعذر حفظ المسودة في هذا المتصفح.");
    return success;
  }

  return {
    title, setTitle, city, setCity, desiredDate, setDesiredDate,
    budget, setBudget, widthCm, setWidthCm, depthCm, setDepthCm,
    material, setMaterial, notes, setNotes, scope, setScope,
    files, previews, selectImages, errors, message, showReview,
    openReview, closeReview: () => setShowReview(false), saveDraft,
  };
}
