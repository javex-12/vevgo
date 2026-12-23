import { Bento } from "./components/Bento";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Loop } from "./components/Loop";
import { Navbar } from "./components/Navbar";
import { Partners } from "./components/Partners";
import { Trust } from "./components/Trust";
import { Waitlist } from "./components/Waitlist";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Bento />
        <Loop />
        <Trust />
        <Partners />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
