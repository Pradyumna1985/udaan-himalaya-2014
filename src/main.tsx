import React, { Suspense, lazy, useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { LightboxProvider } from "@/components/Lightbox";
import { ScrollProgress, SiteFooter, SiteHeader } from "@/components/PageChrome";
import "@/styles/globals.css";

declare global {
  interface Window {
    gtag?: (command: string, ...parameters: unknown[]) => void;
  }
}

const LandingPage = lazy(() => import("@/pages/LandingPage"));
const StoryPage = lazy(() => import("@/pages/StoryPage"));
const GalleryPage = lazy(() => import("@/pages/GalleryPage"));

function AnalyticsPageView() {
  const { pathname } = useLocation();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    const pageTitle = pathname === "/story"
      ? "The story · Udaan · Himachal 2014"
      : pathname === "/gallery"
        ? "The photographs · Udaan · Himachal 2014"
        : "Udaan · Himachal 2014";

    window.gtag?.("event", "page_view", {
      page_title: pageTitle,
      page_location: window.location.href,
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <HashRouter>
      <AnalyticsPageView />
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
