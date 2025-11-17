// src/components/wisata/WisataDetail.jsx
import { MapPinned, Star, Clock, ArrowLeft } from "lucide-react";

export default function WisataDetail({ wisata, onBack }) {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-2 transition"
        >
          <ArrowLeft size={20} />
          Kembali ke Daftar
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header with Image */}
          {wisata.imageUrl ? (
            <div className="h-64 md:h-96 overflow-hidden relative">
              <img
                src={wisata.imageUrl}
                alt={wisata.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="text-6xl mb-4">{wisata.image}</div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  {wisata.name}
                </h1>
                <p className="text-lg md:text-xl flex items-center gap-2">
                  <MapPinned size={20} />
                  {wisata.location}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8">
              <div className="text-8xl mb-4">{wisata.image}</div>
              <h1 className="text-4xl font-bold mb-2">{wisata.name}</h1>
              <p className="text-xl text-teal-100 flex items-center gap-2">
                <MapPinned size={20} />
                {wisata.location}
              </p>
            </div>
          )}

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <Star size={20} />
                  <span className="font-semibold">Rating</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">
                  {wisata.rating}
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                <div className="flex items-center gap-2 text-green-600 mb-1">
                  <Clock size={20} />
                  <span className="font-semibold">Waktu Terbaik</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">
                  {wisata.bestTime}
                </p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-100">
                <div className="flex items-center gap-2 text-amber-600 mb-1">
                  <span className="text-xl">💰</span>
                  <span className="font-semibold">Harga</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">
                  {wisata.price}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-emerald-600">📝</span>
                Tentang
              </h2>
              <p className="text-gray-700 leading-relaxed text-justify">
                {wisata.description}
              </p>
            </div>

            {/* Activities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-emerald-600">🎯</span>
                Aktivitas
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {wisata.activities.map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-emerald-50 p-4 rounded-lg border border-emerald-100 hover:bg-emerald-100 transition"
                  >
                    <span className="text-emerald-600 font-bold text-lg">
                      ✓
                    </span>
                    <span className="text-gray-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-yellow-500">💡</span>
                Tips Berkunjung
              </h2>
              <div className="space-y-3">
                {wisata.tips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400 hover:bg-yellow-100 transition"
                  >
                    <span className="text-2xl flex-shrink-0">💡</span>
                    <span className="text-gray-700">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
