import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import Skills from "@/components/Sections/Skills";

export default function Home() {
  return (
    <main className="w-full block">
      <Hero />
      <About />
      <Skills />
    </main>
  );
}
