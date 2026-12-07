import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { RouteScroll } from "./components/layout/RouteScroll";

const CareerPathsPage = lazy(() =>
  import("./pages/CareerPathsPage").then((module) => ({ default: module.CareerPathsPage })),
);
const WhySkipperXPage = lazy(() =>
  import("./pages/WhySkipperXPage").then((module) => ({ default: module.WhySkipperXPage })),
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((module) => ({ default: module.ContactPage })),
);

export default function App() {
  return (
    <BrowserRouter>
      <RouteScroll />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/career-paths" element={<CareerPathsPage />} />
          <Route path="/why-skipperx" element={<WhySkipperXPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
