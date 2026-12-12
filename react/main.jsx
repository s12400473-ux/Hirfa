import { createRoot } from "react-dom/client";
import Home from "./Home.jsx";
import Services from "./Services.jsx";
import ServiceDetails from "./ServiceDetails.jsx";
import Login from "./Login.jsx";
import { getSignedInUser } from "./login.js";

const home = { Page: Home, title: "الرئيسية" };
const pages = {
  "/": home,
  "/index.html": home,
  "/services.html": { Page: Services, title: "استكشف الخدمات" },
  "/service-details.html": { Page: ServiceDetails, title: "تفاصيل الخدمة" },
  "/login.html": { Page: Login, title: "تسجيل الدخول" }
};

const root = createRoot(document.getElementById("root"));

function renderApp() {
  const path = window.location.pathname;
  const page = pages[path];

  if (!page) {
    window.location.replace("/index.html");
    return;
  }

  const user = getSignedInUser();
  if (page.Page === Login && user) {
    window.location.replace("/index.html");
    return;
  }

  const { Page, title } = page;
  document.title = "حِرفة | " + title;
  const serviceId = window.location.hash.slice(1);
  root.render(<Page serviceId={serviceId} />);
}

window.addEventListener("hashchange", renderApp);
window.addEventListener("pageshow", event => {
  if (event.persisted) renderApp();
});
renderApp();
