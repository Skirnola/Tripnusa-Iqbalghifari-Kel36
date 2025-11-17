// src/components/home/HeroSection.jsx
import { getAllWisata } from "../../data/wisata";

export default function HeroSection() {
  const allWisata = getAllWisata();
  const avgRating = (
    allWisata.reduce((sum, w) => sum + w.rating, 0) / allWisata.length
  ).toFixed(1);

  return (
    <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Jelajahi Keindahan Nusantara
        </h1>
        <p className="text-lg md:text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
          Temukan destinasi wisata terbaik dari Sabang sampai Merauke. Nikmati
          keindahan alam dan budaya Indonesia yang memukau.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          <div className="bg-white/10 backdrop-blur px-6 py-4 rounded-lg min-w-[140px]">
            <div className="text-3xl md:text-4xl font-bold">
              {allWisata.length}
            </div>
            <div className="text-sm text-teal-100">Destinasi</div>
          </div>
          <div className="bg-white/10 backdrop-blur px-6 py-4 rounded-lg min-w-[140px]">
            <div className="text-3xl md:text-4xl font-bold">3</div>
            <div className="text-sm text-teal-100">Kategori</div>
          </div>
          <div className="bg-white/10 backdrop-blur px-6 py-4 rounded-lg min-w-[140px]">
            <div className="text-3xl md:text-4xl font-bold">{avgRating}</div>
            <div className="text-sm text-teal-100">Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
}
