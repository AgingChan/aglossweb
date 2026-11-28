import { Agents } from "../components/site/Agents";
import { Commands } from "../components/site/Commands";
import { Faq } from "../components/site/Faq";
import { Features } from "../components/site/Features";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { Hero } from "../components/site/Hero";
import { HowItWorks } from "../components/site/HowItWorks";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <HowItWorks />
        <Features />
        <Agents />
        <Commands />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
