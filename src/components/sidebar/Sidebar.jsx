// src/components/sidebar/Sidebar.jsx
import { Home, MapPin, User, X } from "lucide-react";

export default function Sidebar({ currentPage, onNavigate, isOpen, onClose }) {
  const navItems = [
    { id: "home", label: "Beranda", icon: Home },
    { id: "wisata", label: "Destinasi Wisata", icon: MapPin },
    { id: "profile", label: "Profil", icon: User },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-emerald-600 to-teal-700 text-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🗺️</span>
              <div>
                <h2 className="font-bold text-xl">TripNusa</h2>
                <p className="text-xs text-teal-100">Jelajahi Indonesia</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden hover:bg-white/10 p-1 rounded"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentPage === item.id
                    ? "bg-white text-emerald-700 shadow-lg transform scale-105"
                    : "hover:bg-white/10 text-white"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Info Box */}
        <div className="absolute bottom-20 left-4 right-4 bg-white/10 backdrop-blur p-4 rounded-lg">
          <p className="text-xs text-teal-100 mb-1">💡 Fakta Bro</p>
          <p className="text-sm font-medium">
            Aplikasi ini dapat digunakan offline!
          </p>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/20">
          <p className="text-xs text-teal-100 text-center">© 2025 TripNusa</p>
          <p className="text-xs text-teal-100 text-center mt-1">
            Progressive Web App
          </p>
        </div>
      </aside>
    </>
  );
}
