// src/pages/HomePage.jsx
import HeroSection from "../components/home/HeroSection";
import FeaturedSection from "../components/home/FeaturedSection";
import CategorySection from "../components/home/CategorySection";
import { getAllWisata } from "../data/wisata";

export default function HomePage({ onNavigate }) {
  const allWisata = getAllWisata();
  const featured = allWisata.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
      <HeroSection />
      <FeaturedSection featured={featured} onNavigate={onNavigate} />
      <CategorySection />
    </div>
  );
}
