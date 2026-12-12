import logo from "./assets/hirfa-logo.png";
import { useLoginPage } from "./login.js";

function Login() {
  const { username, password, error, invalidField, pending, handleChange, handleSubmit } = useLoginPage();

  return (
    <main className="grid min-h-screen place-items-center bg-surface px-4 py-10 font-page text-on-surface">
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
  );
}

export default Login;
