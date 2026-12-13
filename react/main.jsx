import { createRoot } from "react-dom/client";
import Home, { SiteLayout } from "./Home.jsx";
import Services from "./Services.jsx";
import ServiceDetails from "./ServiceDetails.jsx";
import Login from "./Login.jsx";
import Professionals from "./Professionals.jsx";
import ProfessionalDetails from "./ProfessionalDetails.jsx";
import Compare from "./Compare.jsx";
import Products from "./Products.jsx";
import ProductDetails from "./ProductDetails.jsx";
import Equipment from "./Equipment.jsx";
import Inspiration from "./hashem_inspiration_08.jsx";
import Customize from "./hashem_customize_09.jsx";
import SpacePlanner from "./hashem_space_planner_13.jsx";
import FindSpecialist from "./FindSpecialist.jsx";
import Budget from "./Budget.jsx";
import Request from "./Request.jsx";
import ProjectCart from "./ProjectCart.jsx";
import MySpace from "./MySpace.jsx";
import ProjectDetails from "./ProjectDetails.jsx";
import { getSignedInUser } from "../js/login.js";

const login = { Page: Login, title: "تسجيل الدخول" };
const pages = {
  "/": login,
  "/index.html": { Page: Home, title: "الرئيسية" },
  "/services.html": { Page: Services, title: "استكشف الخدمات" },
  "/service-details.html": { Page: ServiceDetails, title: "تفاصيل الخدمة" },
  "/professionals.html": { Page: Professionals, title: "المهنيون والورش" },
  "/professional-details.html": { Page: ProfessionalDetails, title: "ملف المختص" },
  "/compare.html": { Page: Compare, title: "المقارنة" },
  "/products.html": { Page: Products, title: "المنتجات" },
  "/product-details.html": { Page: ProductDetails, title: "تفاصيل المنتج" },
  "/equipment.html": { Page: Equipment, title: "المعدات" },
  "/inspiration.html": { Page: Inspiration, title: "معرض الإلهام", withSiteLayout: true },
  "/customize.html": { Page: Customize, title: "صمّم طلبك", withSiteLayout: true },
  "/space-planner.html": { Page: SpacePlanner, title: "تخطيط المساحة", withSiteLayout: true },
  "/find-specialist.html": { Page: FindSpecialist, title: "دلّني على المختص", withSiteLayout: true },
  "/budget.html": { Page: Budget, title: "الميزانية والتقدير", withSiteLayout: true },
  "/request.html": { Page: Request, title: "تجهيز الطلب", withSiteLayout: true },
  "/project-cart.html": { Page: ProjectCart, title: "سلة المشروع" },
  "/my-space.html": { Page: MySpace, title: "مساحتي" },
  "/project-details.html": { Page: ProjectDetails, title: "تفاصيل المشروع" },
  "/login.html": login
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

  const { Page, title, withSiteLayout } = page;
  document.title = "حِرفة | " + title;
  const { hash, search } = window.location;
  const serviceId = hash.startsWith("#srv-") ? hash.slice(1) : new URLSearchParams(search).get("id");
  const content = <Page serviceId={serviceId} />;
  root.render(withSiteLayout ? <SiteLayout>{content}</SiteLayout> : content);
}

window.addEventListener("hashchange", renderApp);
window.addEventListener("pageshow", event => {
  if (event.persisted) renderApp();
});
renderApp();
