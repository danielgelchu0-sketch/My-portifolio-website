import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import StatsBanner from "./components/sections/StatsBanner";
import Projects from "./components/sections/Projects";
import Certificates from "./components/sections/Certificates";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900 flex flex-col font-sans selection:bg-gold/30 selection:text-navy">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsBanner />
        <Projects />
        <Certificates />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
