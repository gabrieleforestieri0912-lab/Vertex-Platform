import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectWall } from "@/components/ProjectWall";

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-fg">
      <Header />
      {/* Cornice centrale con bordi laterali, come su vercel.com */}
      <div className="mx-auto max-w-[1200px] border-x border-line">
        <main>
          <Hero />
          <ProjectWall />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  );
}
