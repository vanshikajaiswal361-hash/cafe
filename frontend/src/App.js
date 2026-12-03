import { useEffect } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import "@/App.css";
import { CafeConfigProvider } from "@/context/CafeConfigContext";
import ErrorBoundary from "@/components/ErrorBoundary";
import Home from "@/pages/Home";
import AdminPanel from "@/pages/AdminPanel";
import GiftNoteView from "@/pages/GiftNoteView";

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
  return null;
}

export const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
};

function App() {
  return (
    <ErrorBoundary>
      <CafeConfigProvider>
        <BrowserRouter>
          <SmoothScroll />
          <Toaster position="top-center" toastOptions={{ style: { fontFamily: "'Plus Jakarta Sans', sans-serif" } }} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gift/:id" element={<GiftNoteView />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </BrowserRouter>
      </CafeConfigProvider>
    </ErrorBoundary>
  );
}

export default App;
