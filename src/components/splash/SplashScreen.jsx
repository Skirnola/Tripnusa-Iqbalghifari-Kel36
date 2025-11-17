// src/components/splash/SplashScreen.jsx
import { useState, useEffect } from "react";

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => onComplete(), 600);
          }, 500);
          return 100;
        }
        return prev + 8;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="text-center space-y-6 relative z-10">
        <div className="text-8xl md:text-9xl animate-bounce">🗺️</div>
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
            TripNusa
          </h1>
          <p className="text-xl md:text-2xl text-teal-100">
            Jelajahi Keindahan Indonesia
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 w-64 md:w-80 bg-white/30 rounded-full h-3 overflow-hidden mx-auto">
          <div
            className="h-full bg-white rounded-full transition-all duration-300 shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white font-semibold text-lg">{progress}%</p>

        <p className="text-teal-100 text-sm animate-pulse">
          Memuat aplikasi...
        </p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 text-center">
        <p className="text-white/80 text-sm">Progressive Web Application</p>
      </div>
    </div>
  );
}
