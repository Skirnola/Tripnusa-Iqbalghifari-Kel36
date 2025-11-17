// src/components/home/FeaturedSection.jsx
import { Camera, MapPinned, Star } from "lucide-react";

export default function FeaturedSection({ featured, onNavigate }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-2">
        <Camera className="text-emerald-600" size={32} />
        Destinasi Unggulan
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((wisata) => (
          <div
            key={wisata.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
            onClick={() => onNavigate("wisata")}
          >
            {/* Image or Emoji */}
            {wisata.imageUrl ? (
              <div className="h-48 overflow-hidden">
                <img
                  src={wisata.imageUrl}
                  alt={wisata.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ) : (
              <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-12 text-center h-48 flex items-center justify-center">
                <div className="text-7xl">{wisata.image}</div>
              </div>
            )}

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {wisata.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3 flex items-center gap-1">
                <MapPinned size={14} className="text-emerald-600" />
                {wisata.location}
              </p>
              <div className="flex items-center gap-1 mb-4">
                <Star size={16} className="fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-gray-700">
                  {wisata.rating}
                </span>
              </div>
              <p className="text-gray-600 text-sm line-clamp-2">
                {wisata.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
