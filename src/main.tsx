import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router-dom";
import { LightboxProvider } from "@/components/Lightbox";
import { ScrollProgress, SiteFooter, SiteHeader } from "@/components/PageChrome";
import "@/styles/globals.css";

const LandingPage = lazy(() => import("@/pages/LandingPage"));
const StoryPage = lazy(() => import("@/pages/StoryPage"));
const GalleryPage = lazy(() => import("@/pages/GalleryPage"));

function App() {
  return (
    <HashRouter>
      <LightboxProvider>
        <div className="page-shell">
          <ScrollProgress />
          <SiteHeader />
          <Suspense fallback={<main className="section-wrap" aria-live="polite"><p className="section-kicker">Udaan · Himachal 2014</p></main>}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </Suspense>
          <SiteFooter />
        </div>
      </LightboxProvider>
    </HashRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
