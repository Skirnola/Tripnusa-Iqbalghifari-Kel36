// src/components/home/CategorySection.jsx
import { Waves, Mountain, Building2 } from "lucide-react";

export default function CategorySection() {
  const categories = [
    {
      icon: Waves,
      title: "Pantai & Laut",
      description: "Keindahan pesisir Indonesia",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Mountain,
      title: "Gunung & Alam",
      description: "Pegunungan menawan",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Building2,
      title: "Budaya & Sejarah",
      description: "Warisan nusantara",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 pb-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Kategori Wisata</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <div
              key={idx}
              className={`${category.bgColor} p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer`}
            >
              <Icon className={`w-16 h-16 ${category.color} mx-auto mb-4`} />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {category.title}
              </h3>
              <p className="text-gray-600">{category.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
