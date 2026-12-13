import { useState } from "react";

// بيانات الأسئلة والاختيارات ثابتة؛ لا نستخدم أي خدمة ذكاء اصطناعي خارجية.
const questions = [
  {
    title: "ما نوع المهمة التي تريد إنجازها؟",
    description: "اختر نوع العمل الأقرب إلى احتياجك.",
    options: [
      { id: "carpentry", title: "صناعة وتفصيل", description: "نجارة وأثاث وخزائن وقطع خشبية مخصصة.", icon: "🪚" },
      { id: "renovation", title: "صيانة وتجديد", description: "ترميم ودهان وإصلاحات وتحسينات للمكان.", icon: "🛠️" },
      { id: "fitout", title: "تجهيز مساحة", description: "تجهيز متجر أو مكتب أو مساحة لمناسبة.", icon: "🏗️" },
      { id: "digital", title: "تصميم وإنتاج رقمي", description: "تصميم ثلاثي الأبعاد ومخططات ونماذج.", icon: "📐" },
    ],
  },
  {
    title: "أين سيُنفّذ العمل؟",
    description: "حدّد مكان التنفيذ لتجهيز المعلومات المناسبة.",
    options: [
      { id: "workshop", title: "في الورشة", description: "يمكن تجهيز القطعة في الورشة ثم نقلها.", icon: "🏭" },
      { id: "site", title: "في الموقع", description: "قد يحتاج العمل إلى معاينة أو تركيب في المكان.", icon: "📍" },
    ],
  },
  {
    title: "ما حجم العمل؟",
    description: "حدّد نطاق العمل لتوضيح احتياجك للمختص.",
    options: [
      { id: "small", title: "مهمة واحدة", description: "قطعة واحدة أو إصلاح محدد.", icon: "🪑" },
      { id: "large", title: "عدة مهام", description: "عدة قطع أو مراحل تنفيذ مترابطة.", icon: "📋" },
    ],
  },
];

// التوصيات الاسترشادية لكل تخصص.
const profiles = {
  carpentry: {
    role: "نجار أثاث ومصمم خشب مخصص",
    workshop: "ورشة نجارة وتصنيع أثاث",
    reason: "هذا النوع من الأعمال يحتاج إلى مختص بالنجارة وقياس القطع واختيار الخامات والوصلات المناسبة.",
    info: ["أبعاد المكان أو القطعة المطلوبة.", "نوع الخشب أو الخامة المفضلة.", "الميزانية التقريبية وموعد التسليم."],
  },
  renovation: {
    role: "فني صيانة وترميم وتشطيبات",
    workshop: "فني أو فريق صيانة للموقع",
    reason: "أعمال الصيانة والتجديد تبدأ عادةً بفحص الحالة الحالية وتحديد سبب المشكلة قبل اختيار طريقة الإصلاح.",
    info: ["صور واضحة للأجزاء المطلوب إصلاحها.", "وصف المشكلة ومتى بدأت.", "الموقع والأوقات المناسبة للمعاينة."],
  },
  fitout: {
    role: "مختص تجهيز مساحات ومعارض",
    workshop: "فريق تجهيز وتركيب للمساحات",
    reason: "تجهيز المساحات يحتاج إلى تنسيق الأبعاد والمواد ومراحل التركيب والجدول الزمني.",
    info: ["مخطط أو أبعاد المساحة.", "الغرض من المساحة وعدد المستخدمين.", "موعد بدء العمل وموعد التسليم."],
  },
  digital: {
    role: "مصمم نماذج ومخططات ثلاثية الأبعاد",
    workshop: "استوديو تصميم ونمذجة رقمية",
    reason: "التصميم الرقمي يساعد على تصور القطعة أو المساحة ومراجعة المقاسات والتفاصيل قبل التنفيذ.",
    info: ["فكرة المشروع أو وصفه.", "الأبعاد والملفات المتوفرة.", "أمثلة بصرية أو أسلوب التصميم المفضل."],
  },
};

// Hook يجمع حالة خطوات الأسئلة والانتقال بينها والنتيجة.
export function useFindSpecialist() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const question = questions[step];
  const selectedOption = question?.options.find((option) => option.id === answers[step]);
  const profile = profiles[answers[0]] || profiles.carpentry;
  const extraInfo = [
    answers[1] === "site" ? "جهّز عنوان الموقع وصوراً واضحة للمكان." : null,
    answers[1] === "workshop" ? "حدّد طريقة نقل القطعة إلى الورشة ومنها." : null,
    answers[2] === "small" ? "أرفق صورة أو وصفاً مختصراً للمهمة." : null,
    answers[2] === "large" ? "جهّز قائمة بالقطع ومراحل التنفيذ." : null,
  ].filter(Boolean);

  // اختيار إجابة في الخطوة الحالية.
  function chooseAnswer(optionId) {
    setAnswers((previous) => ({ ...previous, [step]: optionId }));
  }

  // لا يسمح بالتقدم قبل اختيار إجابة.
  function nextStep() {
    if (!answers[step]) return;
    if (step === questions.length - 1) setShowResult(true);
    else setStep((previous) => previous + 1);
  }

  // الرجوع يسمح بتعديل الإجابة السابقة.
  function previousStep() {
    if (showResult) setShowResult(false);
    else setStep((previous) => Math.max(0, previous - 1));
  }

  // إعادة المعالج إلى بدايته.
  function restart() {
    setStep(0);
    setAnswers({});
    setShowResult(false);
  }

  return {
    step,
    totalSteps: questions.length,
    question,
    selected: answers[step] || "",
    selectedOption,
    profile: { ...profile, info: [...profile.info, ...extraInfo] },
    showResult,
    chooseAnswer,
    nextStep,
    previousStep,
    restart,
  };
}
