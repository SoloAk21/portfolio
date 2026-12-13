import { AppProvider } from "./lib/app-context";
import NavBar from "./jsm/NavBar";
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
      <NavBar />
      <main id="main">
        <Hero />
        <Showcase />
        <LogoShowcase />
        <FeatureCards />
        <Experience />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </AppProvider>
  );
}
