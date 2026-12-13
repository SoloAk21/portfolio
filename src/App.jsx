import { lazy, Suspense } from "react";
import { AppProvider, useApp } from "./lib/app-context";
import { useArtMode } from "./lib/hooks";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Stack from "./sections/Stack";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const WorldScene = lazy(() => import("./three/WorldScene"));

/** The page-wide particle field, on capable desktops only. */
function Backdrop() {
  const { reduced, introDone, theme } = useApp();
  const mode = useArtMode(reduced);
  if (mode !== "3d") return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Suspense fallback={null}>
        <WorldScene introDone={introDone} theme={theme} />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="grain min-h-screen">
        <Preloader />
        <ScrollProgress />
        <Cursor />
        <Backdrop />
        <Header />
        <main id="main" className="relative z-[1]">
          <Hero />
          <About />
          <Stack />
          <Work />
          <Contact />
        </main>
        <div className="relative z-[1]">
          <Footer />
        </div>
      </div>
    </AppProvider>
  );
}
