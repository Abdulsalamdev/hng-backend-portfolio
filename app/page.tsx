import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import DeepDive from "@/components/DeepDive";
import Reflection from "@/components/Reflection";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
     <Navbar />
        <main className="pt-20">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <DeepDive />
        <Reflection />
        <Contact />
      </main>
    </>
  );
}