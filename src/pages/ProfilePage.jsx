// src/pages/ProfilePage.jsx

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4 md:p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white text-center">
            <div className="w-32 h-32 bg-white rounded-full mx-auto mb-4 flex items-center justify-center text-6xl shadow-lg">
              👨‍💻
            </div>
            <h1 className="text-3xl font-bold">Profil Mahasiswa</h1>
            <p className="text-teal-100 mt-2">TripNusa</p>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-6">
            <div className="border-b pb-4">
              <p className="text-sm text-gray-600 mb-1">Nama Lengkap</p>
              <p className="text-2xl font-bold text-gray-800">Iqbal Ghifari</p>
            </div>

            <div className="border-b pb-4">
              <p className="text-sm text-gray-600 mb-1">NIM</p>
              <p className="text-2xl font-bold text-gray-800">21120123140175</p>
            </div>

            <div className="border-b pb-4">
              <p className="text-sm text-gray-600 mb-1">Kelompok</p>
              <p className="text-2xl font-bold text-gray-800">Kelompok 36</p>
            </div>

            <div className="border-b pb-4">
              <p className="text-sm text-gray-600 mb-1">Program Studi</p>
              <p className="text-2xl font-bold text-gray-800">
                Teknik Komputer
              </p>
            </div>

            <div className="border-b pb-4">
              <p className="text-sm text-gray-600 mb-1">Universitas</p>
              <p className="text-2xl font-bold text-gray-800">
                Universitas Diponegoro
              </p>
            </div>

            {/* About App */}
            <div className="mt-8 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border border-emerald-100">
              <h3 className="font-bold text-gray-800 mb-3 text-lg flex items-center gap-2">
                <span className="text-2xl">📱</span>
                Tentang Aplikasi
              </h3>
              <p className="text-gray-700 leading-relaxed text-justify">
                TripNusa adalah aplikasi Progressive Web App (PWA) yang
                menampilkan destinasi wisata terbaik di Indonesia. Aplikasi ini
                dibuat menggunakan React dengan Vite sebagai build tool,
                Tailwind CSS untuk styling, dan menerapkan teknologi Service
                Worker untuk kemampuan offline. Data wisata disimpan dalam
                format API yang terstruktur dan dapat diakses secara efisien.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-bold text-gray-800 mb-3 text-lg flex items-center gap-2">
                <span className="text-2xl">🛠️</span>
                Tools yang Digunakan
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <p className="font-semibold text-gray-800">React.js</p>
                  <p className="text-xs text-gray-600">UI Library</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <p className="font-semibold text-gray-800">Vite</p>
                  <p className="text-xs text-gray-600">Build Tool</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <p className="font-semibold text-gray-800">Tailwind CSS</p>
                  <p className="text-xs text-gray-600">Styling</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <p className="font-semibold text-gray-800">PWA</p>
                  <p className="text-xs text-gray-600">Offline Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
