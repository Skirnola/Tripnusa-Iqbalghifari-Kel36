// src/components/wisata/WisataGrid.jsx
import { MapPinned, Star } from "lucide-react";

export default function WisataGrid({ wisataList, onSelect }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {wisataList.map((wisata) => (
        <div
          key={wisata.id}
          onClick={() => onSelect(wisata)}
          className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all transform hover:-translate-y-2"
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
            <div className="mb-2">
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold uppercase">
                {wisata.category}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {wisata.name}
            </h3>
            <p className="text-gray-600 text-sm mb-2 flex items-center gap-1">
              <MapPinned size={14} className="text-emerald-600" />
              {wisata.location}
            </p>
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-700">
                {wisata.rating}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
