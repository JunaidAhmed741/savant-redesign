import Header from "./components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Partner from "./components/Partner";
import Services from "./components/Services";
import Recruitment from "./components/Recruitment";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Partner />
        <Services />
        <Recruitment />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
