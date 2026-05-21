import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CategoryGrid from "@/components/CategoryGrid";
import SocialFeed from "@/components/SocialFeed";
import ReviewCarousel from "@/components/ReviewCarousel";
import USPBar from "@/components/USPBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <TopBar />
      <Navbar />
      <Hero />
      <ProductGrid />
      <CategoryGrid />
      <SocialFeed />
      <ReviewCarousel />
      <USPBar />
      <Footer />
    </main>
  );
}
