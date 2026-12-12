import logo from "./assets/hirfa-logo.png";
import { arabicNumber, detailLink, apiImage, sortOptions, useServicesPage } from "./services.js";

export function ApiStatus({ request, label, errorMessage }) {
  if (request.loading) {
    return <p className="text-body-md text-on-surface-variant" role="status">جارٍ تحميل {label}…</p>;
  }
  if (request.error) {
    return (
      <div className="rounded-lg bg-surface-container px-4 py-3 text-body-md">
        <p className="text-secondary" role="alert">{errorMessage ?? request.error}</p>
        <button type="button" className="mt-2 cursor-pointer rounded-lg bg-primary px-3 py-2 text-label-md text-white"
          onClick={request.retry}>
          حاول مرة ثانية
        </button>
      </div>
    );
  }
  return null;
}

function CategoryButton({ category, selected, onSelect }) {
  return (
    <button
      className="cursor-pointer rounded-full bg-surface-container-high px-3 py-1.5 text-label-md text-primary
        hover:bg-surface-variant aria-pressed:bg-primary aria-pressed:text-white"
      data-category={category.value}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(category.value)}
    >
      {category.label}
    </button>
  );
}

function ChoiceMenu({ name, icon, options, value, open, onToggle, onSelect }) {
  let selectedLabel = options[0].label;
  const optionsList = [];
  for (const option of options) {
    if (option.value === value) {
      selectedLabel = option.label;
    }
    optionsList.push(
      <label
        className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 hover:bg-surface-container-high"
        key={option.value}
      >
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={option.value === value}
          className="accent-primary-container"
          onChange={() => onSelect(option.value)}
        />
        {option.label}
      </label>
    );
  }

  return (
    <div className="relative min-w-0">
      <button
        id={name + "-choice"}
        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg bg-white px-3 py-2.5
          text-label-md text-primary"
        type="button"
        data-menu-button=""
        aria-expanded={open}
        aria-controls={name + "-choice-options"}
        onClick={onToggle}
      >
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]!" aria-hidden="true" dir="ltr">
            {icon}
          </span>
          <span data-choice-label="">
            {selectedLabel}
          </span>
        </span>
        <span className="material-symbols-outlined text-[18px]!" aria-hidden="true" dir="ltr">
          expand_more
        </span>
      </button>
      <div
        id={name + "-choice-options"}
        role="group"
        aria-label={selectedLabel}
        className={"absolute inset-x-0 top-full z-40 mt-1 max-h-64 overflow-y-auto rounded-lg border " +
          "border-outline-variant/50 bg-white p-2 text-label-md shadow-lg" + (open ? "" : " hidden")}
      >
        {optionsList}
      </div>
    </div>
  );
