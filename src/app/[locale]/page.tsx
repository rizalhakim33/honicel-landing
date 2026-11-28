import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Sustainability from "@/components/Sustainability";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      {/* Structured data khusus homepage */}
      <JsonLd />
      <Hero />
      <About />
      <Products />
      <Sustainability />
      <Industries />
      <Contact />
    </>
  );
}
