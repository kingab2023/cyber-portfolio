import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Projects from "./components/Projects";
import Architecture from "./components/Architecture";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <Hero />
      <Highlights />
      <Projects />
      <Architecture />
      <Skills />
      <Contact />
    </div>
  );
}
