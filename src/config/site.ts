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
}

export const siteConfig: SiteConfig = {
  name: "Ayana Bakery",
  brandTag: "Roti & Pastry Rumahan",
  tagline: "Baked with quality, made for moments",
  description:
    "Ayana Bakery menghadirkan aneka roti lembut, milk bun, croissant, dan pastry rumahan yang dipanggang hangat setiap hari. Siap dipesan dan diantar langsung lewat WhatsApp serta melayani titip jual ke minimarket dan kantin sekolah sekitar Bekasi.",
  history: {
    title: "History of Ayana Bakery",
    foundingYear: "2021",
    initialCapital: "Rp50.000",
    paragraphs: [
      "Ayana Bakery berawal dari sebuah hal sederhana yang tidak pernah diduga sebelumnya. Berawal dari hobi membuat roti di dapur rumah dan membagikannya kepada teman-teman terdekat.",
      "Sampai suatu hari, seorang teman ingin menikmati roti buatan kami tanpa rasa sungkan dan berkata, 'Aku mau beli dong.' Pembelian pertama saat itu bernilai Rp50.000.",
      "Uang Rp50.000 tersebut memiliki arti yang sangat mendalam—untuk pertama kalinya, sebuah penghasilan lahir dari kerja keras dan karya sendiri. Modal tersebut kemudian diputar kembali untuk membeli bahan baku, dimulai dengan membuat croissant menggunakan Danish pastry.",
      "Dari modal awal yang sederhana tersebut, kami terus belajar memproduksi, menerima pesanan antar via WhatsApp, hingga menitipkan roti ke minimarket dan kantin sekolah sekitar. Semua dijalani setahap demi setahap dengan penuh rasa syukur.",
    ],
    productHighlights: [
      "Aneka Roti Lembut & Milk Bun",
      "Bolu & Kue Rumahan",
      "Bolen Pisang Gurih & Manis",
      "Croissant & Pastry Panggang",
      "Cookies Renyah Homemade",
      "Snack Box & Titip Jual Kantin",
    ],
  },
  contact: {
    address: "Jl. Makrik No. 40, Bojong Rawalumbu, Kota Bekasi",
    phone: "+62 877-7420-2356",
    whatsapp: "+62 877-7420-2356",
    whatsappLink:
      "https://wa.me/6287774202356?text=Halo%20Ayana%20Bakery,%20saya%20ingin%20pesan%20roti%20atau%20tanya%20seputar%20produk",
    email: "halo@ayanabakery.com",
    openingHours: "Setiap Hari: 07.00 - 21.00 WIB",
    freshBatchTimes: "Batch Roti Hangat: 07.30 & 14.00 WIB",
    mapsUrl: "https://maps.app.goo.gl/SmQHEyhQHA5dxYSf8",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=-6.2905411,106.9996571&t=&z=17&ie=UTF8&iwloc=&output=embed",
  },
  logo: {
    src: "/images/logo.png",
    alt: "Logo Resmi Ayana Bakery",
  },
  stats: [
    { value: "2021", label: "Tahun Berdiri" },
    { value: "20+", label: "Varian Roti & Pastry" },
    { value: "100%", label: "Homemade & Alami" },
    { value: "4.9", label: "Rating Kepuasan" },
  ],
  pillars: [
    {
      title: "Bahan Pilihan Berkualitas",
      description:
        "Menggunakan mentega, tepung, dan bahan alami pilihan yang aman dinikmati anak-anak maupun keluarga tanpa pengawet sintetis.",
      icon: "Wheat",
    },
    {
      title: "Lembut & Higienis",
      description:
        "Adonan difermentasi dengan waktu yang pas dan dikemas rapi agar tetap empuk, bersih, dan nikmat sampai ke tangan pembeli.",
      icon: "Hourglass",
    },
    {
      title: "Dipanggang Hangat Setiap Hari",
      description:
        "Roti dan pastry selalu dipanggang segar dari dapur kami agar kesegaran dan aromanya tetap terjaga saat diantar.",
      icon: "Flame",
    },
  ],
  services: [
    {
      id: "roti-harian",
      category: "Harian & Bekal Sekolah",
      title: "Aneka Roti Lembut & Milk Bun",
      description:
        "Roti sobek lembut, milk bun empuk, dan roti manis aneka isi yang pas untuk sarapan keluarga, bekal anak sekolah, maupun camilan sore.",
      icon: "Croissant",
    },
    {
      id: "pastry-viennoiserie",
      category: "Pastry & Camilan",
      title: "Croissant, Danish & Bolen Pisang",
      description:
        "Croissant renyah dengan aroma butter yang harum, bolen pisang cokelat keju yang legit, serta pastry panggang hangat buatan rumahan.",
      icon: "CakeSlice",
    },
    {
      id: "pesan-antar-wa",
      category: "Pesan Mudah",
      title: "Pesan & Antar Langsung via WhatsApp",
      description:
        "Tidak perlu repot keluar rumah—cukup pilih roti lewat chat WhatsApp, pesanan roti hangat langsung kami antarkan ke alamat Anda.",
      icon: "LocalShipping",
    },
    {
      id: "titip-jual-kantin",
      category: "Mitra Jualan Sekitar",
      title: "Titip Jual Minimarket & Kantin Sekolah",
      description:
        "Melayani pasokan dan titip jual roti kemasan higienis dengan harga ramah di kantong untuk minimarket, kantin sekolah, koperasi, dan warung.",
      icon: "Store",
    },
    {
      id: "bolu-cake",
      category: "Kue & Syukuran",
      title: "Bolu Rumahan & Kue Ulang Tahun",
      description:
        "Bolu gulung lembut, bolu potong, dan kue ulang tahun sederhana yang bisa dipesan sesuai selera untuk acara keluarga atau syukuran.",
      icon: "Gift",
    },
    {
      id: "cookies-hampers",
      category: "Arisan & Acara",
      title: "Cookies Toples & Paket Snack Box",
      description:
        "Kue kering rumahan dan paket snack box praktis untuk keperluan arisan, pengajian, rapat warga, acara sekolah, hingga bingkisan hari raya.",
      icon: "Boxes",
    },
  ],
};
