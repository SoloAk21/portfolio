import { AppProvider } from "./lib/app-context";
import NavBar from "./jsm/NavBar";
import Loader from "./jsm/Loader";
import Cursor from "./jsm/Cursor";
import ScrollProgress from "./jsm/ScrollProgress";
import KineticBand from "./jsm/KineticBand";
import Hero from "./jsm/Hero";
import Showcase from "./jsm/Showcase";
import LogoShowcase from "./jsm/LogoShowcase";
import FeatureCards from "./jsm/FeatureCards";
import Experience from "./jsm/Experience";
import TechStack from "./jsm/TechStack";
import Contact from "./jsm/Contact";
import Footer from "./jsm/Footer";

export default function App() {
  return (
    <AppProvider>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <NavBar />
      <main id="main">
        <Hero />
        <Showcase />
        <KineticBand />
        <FeatureCards />
        <LogoShowcase />
        <Experience />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </AppProvider>
  );
}
