import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedCakes from "./components/FeaturedCakes";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });

  AOS.refresh();
}, []);
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedCakes />
      <About />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </>
  );
}

export default App;