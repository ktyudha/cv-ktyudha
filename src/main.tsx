import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import GetBrowserRoutes from "./components/utils/Router.tsx";
import { ToastContainer } from "react-toastify";
import * as Sentry from "@sentry/react";
import { initAnalytics } from "./constant/analytics";

// import Loader from "@/components/reusable/Loader.tsx";
import "./styles/main.css";

initAnalytics();

const sentryCreateBrowserRouter =
  Sentry.wrapCreateBrowserRouterV6(createBrowserRouter);
const router = sentryCreateBrowserRouter(GetBrowserRoutes());
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);

root.render(
  <StrictMode>
    <ToastContainer />
    {/* <Suspense fallback={<Loader />}> */}
    <RouterProvider router={router} />
    {/* </Suspense> */}
  </StrictMode>,
);
