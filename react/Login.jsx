import logo from "../hirfa-logo.png";
import { useLoginPage } from "../js/login.js";
import { useMenu } from "../js/services.js";

function Login() {
  const { menu, toggleMenu, handleEscape } = useMenu();

  const { username, password, error, invalidField, pending, handleChange, handleSubmit } = useLoginPage();

  return (
    <div className="flex min-h-screen flex-col bg-surface" onKeyDown={handleEscape}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-60
          focus:rounded focus:bg-white focus:p-2"
      >
        تجاوز إلى المحتوى
      </a>

      <header className="relative z-50 bg-primary-container lg:sticky lg:top-0 text-surface shadow-sm">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3
            lg:h-16 lg:flex-row lg:px-gutter lg:py-0"
        >
          <div className="flex min-w-0 flex-col items-center gap-2 lg:flex-row lg:gap-5">
            <a className="shrink-0" href="index.html">
              <img
                src={logo}
                width="805"
                height="338"
                className="h-10 w-auto max-w-[110px] object-contain"
                alt="حِرفة HIRFA، الرئيسية"
              />
            </a>

            <nav
              className="flex flex-wrap items-center justify-center gap-1 lg:gap-4"
              aria-label="التنقّل الرئيسي"
            >
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="services.html"
              >
                الخدمات
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="professionals.html"
              >
                المهنيون والورش
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="products.html"
              >
                المنتجات
              </a>
              <a
                className="rounded px-2 py-1 text-label-md text-tertiary-fixed-dim hover:text-white"
                href="equipment.html"
              >
                المعدات
              </a>

              <div className="relative">
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-label-md
                    text-tertiary-fixed-dim hover:text-white"
                  data-menu-button=""
                  aria-expanded={menu === "project-tools"}
                  aria-controls="project-tools"
                  onClick={() => toggleMenu("project-tools")}
                >
                  أدوات مشروعي
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true" dir="ltr">
                    expand_more
                  </span>
                </button>
                <div
                  id="project-tools"
                  className={
                    "mt-2 w-48 lg:absolute lg:start-0 lg:top-full lg:z-50 rounded-lg bg-surface-container p-2 " +
                    "text-primary shadow-lg" +
                    (menu === "project-tools" ? "" : " hidden")
                  }
                >
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="inspiration.html">
                    الإلهام والمعارض
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="customize.html">
                    التخصيص والتفصيل
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="space-planner.html">
                    تخطيط المساحة
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="find-specialist.html">
                    دلّني على المختص
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="budget.html">
                    الميزانية والتقدير
                  </a>
                  <a className="block rounded px-3 py-2 text-label-md hover:bg-current/5" href="request.html">
                    تجهيز الطلب
                  </a>
                </div>
              </div>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              className="flex min-h-10 items-center gap-1 rounded-lg bg-white/10 px-2.5 text-label-md hover:bg-white/20"
              href="my-space.html"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true" dir="ltr">
                folder_shared
              </span>
              <span>مساحتي</span>
            </a>
            <a
              className="flex min-h-10 items-center rounded-lg px-2 text-tertiary-fixed-dim hover:text-white"
              href="project-cart.html"
              aria-label="سلة المشروع"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true" dir="ltr">
                shopping_bag
              </span>
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="grid flex-1 place-items-center bg-surface px-4 py-10 font-page text-on-surface">
        <section
          className="w-full max-w-sm rounded-xl border border-outline-variant/60 bg-white p-8 shadow-sm"
          aria-labelledby="login-heading"
        >
          <img
            className="box-content mx-auto mb-5 h-12 w-auto rounded-lg bg-primary-container px-3 py-2"
            src={logo}
            alt="حِرفة HIRFA"
            width="805"
            height="338"
          />
          <h1 className="text-center text-headline-md text-primary" id="login-heading">
            تسجيل الدخول
          </h1>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label className="mb-1.5 block text-label-lg text-primary" htmlFor="username">
                اسم المستخدم
              </label>
              <input
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2.5 text-body-md
                  focus:border-primary focus:outline-2 focus:outline-primary"
                id="username"
                name="username"
                dir="auto"
                autoComplete="username"
                value={username}
                aria-invalid={invalidField === "username"}
                aria-describedby={invalidField === "username" ? "login-error" : undefined}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-label-lg text-primary" htmlFor="password">
                كلمة المرور
              </label>
              <input
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2.5 text-body-md
                  focus:border-primary focus:outline-2 focus:outline-primary"
                id="password"
                name="password"
                type="password"
                dir="auto"
                autoComplete="current-password"
                value={password}
                aria-invalid={invalidField === "password"}
                aria-describedby={invalidField === "password" ? "login-error" : undefined}
                onChange={handleChange}
                required
              />
            </div>

            {error && (
              <p className="rounded-lg bg-error-container px-3 py-2 text-body-sm text-on-error-container" id="login-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="w-full cursor-pointer rounded-lg bg-primary-container px-4 py-2.5 text-label-lg text-white
                hover:bg-primary disabled:cursor-wait disabled:opacity-60"
              type="submit"
              disabled={pending}
            >
              {pending ? "جارٍ تسجيل الدخول…" : "دخول"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Login;
