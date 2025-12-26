import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import ProductCards from "@/components/home/ProductCards";
import Trust from "@/components/home/Trust";
import ProductStory from "@/components/home/ProductStory";


export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Pillars />
      <ProductStory />
      <Trust />
    </main>
  );
}
