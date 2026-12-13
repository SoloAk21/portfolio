import { AppProvider } from "./lib/app-context";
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

export default function App() {
  return (
    <AppProvider>
      <div className="grain min-h-screen">
        <Preloader />
        <ScrollProgress />
        <Cursor />
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Stack />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}
