// src/pages/WisataPage.jsx
import { useState } from "react";
import { getAllWisata } from "../data/wisata";
import WisataGrid from "../components/wisata/WisataGrid";
import WisataDetail from "../components/wisata/WisataDetail";

export default function WisataPage() {
  const [selectedWisata, setSelectedWisata] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");

  const allWisata = getAllWisata();
  const filteredWisata =
    filterCategory === "all"
      ? allWisata
      : allWisata.filter((w) => w.category === filterCategory);

  if (selectedWisata) {
    return (
      <WisataDetail
        wisata={selectedWisata}
        onBack={() => setSelectedWisata(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Destinasi Wisata
        </h1>

        {/* Filter */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {["all", "pantai", "gunung", "budaya"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                filterCategory === cat
                  ? "bg-emerald-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow"
              }`}
            >
              {cat === "all"
                ? "Semua"
                : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <WisataGrid wisataList={filteredWisata} onSelect={setSelectedWisata} />
      </div>
    </div>
  );
}
