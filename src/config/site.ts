export interface SiteConfig {
  name: string;
  brandTag: string;
  tagline: string;
  description: string;
  history: {
    title: string;
    foundingYear: string;
    initialCapital: string;
    paragraphs: string[];
    productHighlights: string[];
  };
  contact: {
    address: string;
    phone: string;
    whatsapp: string;
    whatsappLink: string;
    email: string;
    openingHours: string;
    freshBatchTimes: string;
    mapsUrl: string;
    mapsEmbedUrl: string;
  };
  logo: {
    src: string;
    alt: string;
  };
  stats: Array<{
    value: string;
    label: string;
  }>;
  pillars: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  services: Array<{
    id: string;
    category: string;
    title: string;
    description: string;
    icon: string;
  }>;
  initialNews: Array<{
    id: string;
    slug: string;
    title: string;
    category: string;
    date: string;
    excerpt: string;
    thumbnail: string;
  }>;
}

export const siteConfig: SiteConfig = {
  name: "Ayana Bakery",
  brandTag: "Artisanal Homemade Bakery",
  tagline: "Baked with quality, made for moments",
  description:
    "Ayana Bakery menghadirkan aneka roti homemade, croissant renyah, kue istimewa, dan pastry berkelas yang dipanggang segar setiap hari dengan bahan alami pilihan dan penuh rasa syukur.",
  history: {
    title: "History of Ayana Bakery",
    foundingYear: "2021",
    initialCapital: "Rp50.000",
    paragraphs: [
      "Ayana Bakery berawal dari sebuah hal sederhana yang tidak pernah diduga sebelumnya. Berawal dari hobi membuat roti dan membagikannya kepada teman-teman terdekat.",
      "Sampai suatu hari, seorang teman ingin menikmati roti buatan saya tanpa rasa sungkan dan berkata, 'Aku mau beli dong.' Pembelian pertama saat itu bernilai Rp50.000.",
      "Uang Rp50.000 tersebut memiliki arti yang sangat mendalam—untuk pertama kalinya, sebuah penghasilan lahir dari kerja keras dan karya sendiri. Modal tersebut kemudian diputar kembali untuk membeli bahan baku, dimulai dengan membuat croissant menggunakan Danish pastry.",
      "Dari modal awal yang sederhana tersebut, kami belajar memproduksi, menjual, dan mengembangkan usaha setahap demi setahap. Ini adalah perjalanan tentang memulai dari hal kecil, tekun belajar dari proses, memutar kembali hasil usaha, dan terus bertumbuh dengan penuh rasa syukur.",
    ],
    productHighlights: [
      "Aneka Roti Lembut & Milk Bun",
      "Bolu & Cake Spesial",
      "Bolen Pisang Gurih & Manis",
      "Artisan Pastry & Croissant",
      "Cookies Renyah Homemade",
      "Aneka Kreasi Homemade Lainnya",
    ],
  },
  contact: {
    address: "Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan",
    phone: "+62 812-3456-7890",
    whatsapp: "+62 812-3456-7890",
    whatsappLink: "https://wa.me/6281234567890?text=Halo%20Ayana%20Bakery,%20saya%20ingin%20bertanya%20seputar%20produk%20dan%20pemesanan",
    email: "halo@ayanabakery.com",
    openingHours: "Setiap Hari: 07.00 - 21.00 WIB",
    freshBatchTimes: "Batch Roti Hangat: 07.30 & 14.00 WIB",
    mapsUrl: "https://maps.app.goo.gl/SmQHEyhQHA5dxYSf8",
    mapsEmbedUrl: "https://maps.google.com/maps?q=Ayana%20Bakery&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  logo: {
    src: "/images/logo.png",
    alt: "Logo Resmi Ayana Bakery",
  },
  stats: [
    { value: "2021", label: "Tahun Berdiri" },
    { value: "50+", label: "Varian Roti & Pastry" },
    { value: "100%", label: "Homemade & Alami" },
    { value: "4.9", label: "Rating Kepuasan" },
  ],
  pillars: [
    {
      title: "Bahan Pilihan Berkualitas",
      description: "Mentega murni, tepung gandum berkualitas tinggi, dan bahan alami tanpa bahan pengawet sintetis.",
      icon: "Wheat",
    },
    {
      title: "Fermentasi & Teknik Sempurna",
      description: "Adonan difermentasi dengan waktu ideal untuk menghasilkan serat roti yang lembut, harum, dan mudah dicerna.",
      icon: "Hourglass",
    },
    {
      title: "Dipanggang Hangat Setiap Hari",
      description: "Komitmen menyajikan setiap roti dan pastry langsung dari panggangan oven agar cita rasa terbaik sampai ke tangan Anda.",
      icon: "Flame",
    },
  ],
  services: [
    {
      id: "roti-harian",
      category: "Harian & Keluarga",
      title: "Aneka Roti Lembut & Milk Bun",
      description:
        "Roti sobek lembut, milk bun viral yang empuk lumer, sourdough, dan roti manis beraneka rasa untuk kehangatan sarapan dan teman minum teh keluarga.",
      icon: "Croissant",
    },
    {
      id: "pastry-viennoiserie",
      category: "Pastry Otentik",
      title: "Specialty Croissant & Danish",
      description:
        "Croissant berlayer renyah dengan aroma butter mewah, bolen pisang khas yang legit, serta variasi Danish manis bertabur buah segar.",
      icon: "CakeSlice",
    },
    {
      id: "bolu-cake",
      category: "Perayaan & Hadiah",
      title: "Bolu Tradisional & Custom Cake",
      description:
        "Bolu gulung lembut, sponge cake, dan tart ulang tahun yang dapat disesuaikan tema desainnya untuk menyempurnakan hari istimewa Anda.",
      icon: "Gift",
    },
    {
      id: "cookies-hampers",
      category: "Bingkisan & Event",
      title: "Cookies Homemade & Snack Box",
      description:
        "Kue kering toples premium serta paket snack box higienis nan lezat untuk kebutuhan rapat, arisan, syukuran, hingga hampers hari raya.",
      icon: "Boxes",
    },
    {
      id: "b2b-supply",
      category: "Kemitraan Usaha",
      title: "Pasokan B2B Kafe & Restoran",
      description:
        "Kerja sama pasokan roti dan pastry konsisten dengan standar mutu terjamin untuk coffee shop, resto, dan mitra usaha kuliner.",
      icon: "Store",
    },
    {
      id: "baking-workshop",
      category: "Edukasi Kuliner",
      title: "Kelas & Demo Baking Rumahan",
      description:
        "Sesi sharing inspiratif belajar membuat aneka roti dan pastry rumahan lezat bernilai jual bersama baker Ayana.",
      icon: "GraduationCap",
    },
  ],
  initialNews: [
    {
      id: "news-1",
      slug: "rahasia-laminated-dough-croissant-renyah",
      title: "Rahasia di Balik Kelezatan Laminated Dough: Mengapa Croissant Renyah Sempurna?",
      category: "Seni Patisserie",
      date: "12 Mei 2025",
      excerpt:
        "Pelajari bagaimana teknik melipat mentega dan kontrol suhu ruang menentukan struktur sarang lebah pada croissant terbaik.",
      thumbnail: "/images/hero-showcase.png",
    },
    {
      id: "news-2",
      slug: "manfaat-fermentasi-alami-untuk-pencernaan",
      title: "Manfaat Fermentasi Roti Alami untuk Kesehatan Pencernaan Anda",
      category: "Kesehatan & Nutrisi",
      date: "08 Mei 2025",
      excerpt:
        "Bakteri asam laktat alami dan proses fermentasi lambat mengubah struktur gluten menjadi lebih ramah bagi sistem pencernaan.",
      thumbnail: "/images/about-baker.png",
    },
    {
      id: "news-3",
      slug: "ayana-bakery-sudut-kafe-baru-dan-koleksi-pastry",
      title: "Ayana Bakery Buka Sudut Kafe Baru: Nikmati Kopi Spesialti & Roti Hangat",
      category: "Kabar Bakery",
      date: "29 April 2025",
      excerpt:
        "Kini Anda dapat menikmati suasana santai di boutique cafe kami sembari menyeruput biji kopi arabika lokal dan pastry favorit.",
      thumbnail: "/images/cafe-interior.png",
    },
  ],
};

