// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import HomePage from "./pages/HomePage";
import WisataPage from "./pages/WisataPage";
import ProfilePage from "./pages/ProfilePage";
import { Menu } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "wisata":
        return <WisataPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="lg:ml-64 min-h-screen">
        {/* Mobile Header */}
        <header className="lg:hidden bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 flex items-center justify-between sticky top-0 z-30 shadow-lg">
          <button
            onClick={() => setSidebarOpen(true)}
            className="hover:bg-white/10 p-2 rounded-lg transition"
          >
            <Menu size={24} />
          </button>
          <h1 className="font-bold text-lg">TripNusa</h1>
          <div className="w-10" />
        </header>

        {/* Page Content */}
        <main>{renderPage()}</main>
      </div>
    </div>
  );
}
