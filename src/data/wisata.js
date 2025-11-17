// src/data/wisata.js

export const WisataAPI = {
  wisata: {
    borobudur: {
      id: "borobudur",
      name: "Candi Borobudur",
      location: "Magelang, Jawa Tengah",
      category: "budaya",
      rating: 4.9,
      image: "🛕",
      // Tambahkan URL gambar di sini (opsional)
      imageUrl:
        "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800",
      description:
        "Candi Buddha terbesar di dunia yang dibangun pada abad ke-9. Merupakan situs warisan dunia UNESCO dengan arsitektur yang memukau dan relief yang menceritakan kisah perjalanan Buddha.",
      bestTime: "Sunrise (04:30 - 06:00)",
      price: "Rp 50.000 - Rp 375.000",
      activities: [
        "Sunrise hunting di Punthuk Setumbu",
        "Berkeliling stupa dan melihat relief Buddha",
        "Mengunjungi museum Borobudur",
        "Foto dengan latar candi megah",
        "Meditasi di area candi",
      ],
      tips: [
        "Datang pagi hari untuk menghindari terik matahari",
        "Gunakan pakaian sopan dan nyaman untuk mendaki",
        "Bawa air minum yang cukup",
        "Booking tiket online untuk diskon",
        "Pakai sunscreen dan topi",
      ],
    },
    rajaampat: {
      id: "rajaampat",
      name: "Raja Ampat",
      location: "Papua Barat",
      category: "pantai",
      rating: 5.0,
      image: "🏝️",
      imageUrl:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
      description:
        "Surga bawah laut dengan keanekaragaman hayati laut terkaya di dunia. Memiliki lebih dari 1.500 spesies ikan, 600 jenis karang, dan pemandangan karst yang menakjubkan.",
      bestTime: "Oktober - April (Musim Kering)",
      price: "Rp 5.000.000 - Rp 20.000.000 (paket)",
      activities: [
        "Snorkeling di spot terbaik dunia",
        "Diving dengan manta ray",
        "Island hopping ke Pianemo",
        "Trekking Piaynemo untuk foto ikonik",
        "Mengunjungi desa Arborek",
        "Kayaking di laguna",
      ],
      tips: [
        "Persiapkan budget yang cukup untuk perjalanan",
        "Bawa peralatan snorkeling sendiri",
        "Booking penginapan 3-6 bulan sebelumnya",
        "Jaga kebersihan laut, jangan buang sampah",
        "Bawa obat-obatan pribadi",
        "Siapkan fisik untuk aktivitas air",
      ],
    },
    bromo: {
      id: "bromo",
      name: "Gunung Bromo",
      location: "Probolinggo, Jawa Timur",
      category: "gunung",
      rating: 4.9,
      image: "🌋",
      imageUrl:
        "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800",
      description:
        "Taman Nasional dengan pemandangan gunung berapi yang spektakuler. Terkenal dengan sunrise terbaik di Indonesia dan lautan pasir yang luas seluas 10 kilometer persegi.",
      bestTime: "April - Oktober (Musim Kemarau)",
      price: "Rp 35.000 - Rp 450.000 (paket jeep)",
      activities: [
        "Sunrise di Pananjakan atau Kingkong Hill",
        "Naik kuda ke kawah Bromo",
        "Eksplorasi lautan pasir",
        "Foto di Bukit Teletubbies",
        "Mengunjungi Pura Luhur Poten",
        "Camping di Cemoro Lawang",
      ],
      tips: [
        "Berangkat jam 3 pagi untuk sunrise",
        "Pakai masker karena banyak debu vulkanik",
        "Sewa jeep dengan driver berpengalaman",
        "Bawa pakaian hangat dan tebal (suhu 5-10°C)",
        "Gunakan sepatu trekking yang nyaman",
        "Booking jeep H-1 untuk harga terbaik",
      ],
    },
    toba: {
      id: "toba",
      name: "Danau Toba",
      location: "Sumatera Utara",
      category: "pantai",
      rating: 4.8,
      image: "🌊",
      imageUrl:
        "https://images.unsplash.com/photo-1598948485421-33a1655d3c18?w=800",
      description:
        "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya. Terbentuk dari letusan supervolcano 74.000 tahun lalu, danau ini menawarkan keindahan alam yang memukau.",
      bestTime: "Sepanjang tahun",
      price: "Rp 10.000 - Rp 50.000",
      activities: [
        "Berkeliling Pulau Samosir dengan motor",
        "Mengunjungi air terjun Sipiso-piso",
        "Menikmati kuliner Batak khas",
        "Berenang di danau yang jernih",
        "Mengunjungi Tomok dan melihat makam Raja Sidabutar",
        "Menyaksikan Sigale-gale dance",
      ],
      tips: [
        "Sewa motor untuk keliling pulau (Rp 75.000/hari)",
        "Coba ikan mas arsik dan saksang khas Batak",
        "Menginap di Tuk-Tuk untuk suasana backpacker",
        "Bawa jaket karena udara sejuk di malam hari",
        "Naik ferry dari Parapat ke Samosir",
        "Kunjungi pasar tradisional di Tomok",
      ],
    },
    tanah_lot: {
      id: "tanah_lot",
      name: "Tanah Lot",
      location: "Tabanan, Bali",
      category: "budaya",
      rating: 4.6,
      image: "🏯",
      imageUrl:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
      description:
        "Pura Hindu yang terletak di atas batu karang di tepi laut. Salah satu ikon wisata Bali dengan sunset yang memukau dan arsitektur tradisional Bali yang indah.",
      bestTime: "Sunset (17:30 - 18:30)",
      price: "Rp 20.000 - Rp 60.000",
      activities: [
        "Menikmati sunset di pura",
        "Berjalan di sekitar area pura",
        "Foto dengan latar batu karang ikonik",
        "Membeli oleh-oleh khas Bali",
        "Menyaksikan ular suci di gua bawah pura",
        "Menikmati pertunjukan tari Kecak",
      ],
      tips: [
        "Datang 1 jam sebelum sunset untuk spot terbaik",
        "Perhatikan jadwal air pasang",
        "Pakai alas kaki yang nyaman untuk berjalan",
        "Hormati aturan pura dan berpakaian sopan",
        "Parkir kendaraan di area yang disediakan",
        "Hindari datang saat hari raya Hindu (sangat ramai)",
      ],
    },
    ijen: {
      id: "ijen",
      name: "Kawah Ijen",
      location: "Banyuwangi, Jawa Timur",
      category: "gunung",
      rating: 4.8,
      image: "💎",
      imageUrl:
        "https://ambilcuti.web.id/wp-content/uploads/2024/09/DJI_0126_1200_comp.webp",
      description:
        "Kawah vulkanik dengan fenomena blue fire yang langka di dunia. Memiliki danau kawah berwarna tosca yang indah dengan kandungan belerang yang tinggi.",
      bestTime: "April - Oktober (Musim Kemarau)",
      price: "Rp 5.000 - Rp 150.000",
      activities: [
        "Trekking malam untuk melihat blue fire",
        "Melihat sunrise di bibir kawah",
        "Foto danau kawah tosca yang indah",
        "Bertemu para penambang belerang",
        "Trekking mengelilingi kawah",
        "Fotografi landscape",
      ],
      tips: [
        "Start pendakian jam 1-2 dini hari",
        "Bawa masker gas atau kain basah untuk asap belerang",
        "Kondisi fisik harus fit (trekking 3 jam)",
        "Sewa guide lokal untuk keamanan",
        "Bawa senter/headlamp yang terang",
        "Pakai sepatu trekking anti selip",
        "Bawa jaket tebal dan sarung tangan",
      ],
    },
    belitung: {
      id: "belitung",
      name: "Tanjung Kelayang",
      location: "Belitung",
      category: "pantai",
      rating: 4.7,
      image: "🏖️",
      imageUrl:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
      description:
        "Pantai dengan batu granit raksasa yang indah dan air laut yang jernih. Lokasi syuting film Laskar Pelangi dengan pemandangan pantai yang eksotis.",
      bestTime: "Maret - Oktober",
      price: "Rp 400.000 - Rp 800.000 (island hopping)",
      activities: [
        "Island hopping 9 pulau",
        "Snorkeling di Pulau Lengkuas",
        "Naik ke mercusuar Lengkuas",
        "Foto di Pantai Tanjung Tinggi",
        "Berenang di Pulau Pasir",
        "Menikmati seafood segar",
      ],
      tips: [
        "Booking paket island hopping dari agen",
        "Bawa sunblock SPF tinggi dan topi",
        "Coba mie Belitung dan gangan khas",
        "Hindari musim angin timur (Desember-Februari)",
        "Sewa GoPro untuk foto underwater",
        "Bawa uang cash yang cukup",
      ],
    },
    wakatobi: {
      id: "wakatobi",
      name: "Wakatobi",
      location: "Sulawesi Tenggara",
      category: "pantai",
      rating: 4.9,
      image: "🐠",
      imageUrl:
        "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=800",
      description:
        "Taman Nasional laut dengan terumbu karang terbaik di dunia. Surga bagi para penyelam dengan visibility hingga 40 meter dan lebih dari 750 spesies karang.",
      bestTime: "April - Juni, Oktober - November",
      price: "Rp 8.000.000 - Rp 25.000.000 (paket)",
      activities: [
        "Diving di 50+ dive sites",
        "Snorkeling di house reef",
        "Mengunjungi Desa Bajo (desa terapung)",
        "Whale watching (musim tertentu)",
        "Fotografi underwater",
        "Island hopping",
      ],
      tips: [
        "Bawa sertifikat diving PADI/SSI",
        "Booking resort 6 bulan sebelumnya",
        "Persiapkan biaya yang cukup (destinasi premium)",
        "Jaga kelestarian terumbu karang",
        "Bawa underwater camera",
        "Siapkan stamina untuk diving multiple",
      ],
    },
    komodo: {
      id: "komodo",
      name: "Pulau Komodo",
      location: "Nusa Tenggara Timur",
      category: "pantai",
      rating: 4.9,
      image: "🦎",
      imageUrl:
        "https://images.unsplash.com/photo-1528127269322-539801943592?w=800",
      description:
        "Habitat asli komodo, kadal terbesar di dunia. Taman Nasional Komodo menawarkan trekking untuk melihat komodo liar dan pantai pink yang langka.",
      bestTime: "April - Desember",
      price: "Rp 3.000.000 - Rp 10.000.000 (paket)",
      activities: [
        "Trekking melihat komodo di habitat asli",
        "Snorkeling di Manta Point",
        "Mengunjungi Pink Beach",
        "Diving dengan manta ray",
        "Trekking ke Padar Island viewpoint",
        "Melihat sunset di Kalong Island",
      ],
      tips: [
        "Wajib ditemani ranger saat trekking",
        "Jangan dekati komodo terlalu dekat",
        "Bawa sepatu trekking yang kokoh",
        "Siapkan stamina untuk trekking",
        "Booking liveaboard untuk pengalaman terbaik",
        "Bawa kamera dengan zoom bagus",
      ],
    },
  },
};

// Helper function untuk get all wisata
export const getAllWisata = () => {
  return Object.values(WisataAPI.wisata);
};

// Helper function untuk get wisata by category
export const getWisataByCategory = (category) => {
  return Object.values(WisataAPI.wisata).filter((w) => w.category === category);
};

// Helper function untuk get wisata by id
export const getWisataById = (id) => {
  return WisataAPI.wisata[id] || null;
};
