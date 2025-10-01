// Mendefinisikan tipe data Product secara lengkap
export type Product = {
    id: number;
    name: string;
    slug: string;
    flavor: string;
    description: string;
    imageSrc: string;
    prices: { [size: string]: number }; // Harga sebagai objek
    category: 'juice' | 'coffee';
    bgColorStart: string;
    bgColorEnd: string;
  };
  
  // Mengekspor daftar ukuran agar bisa digunakan di semua komponen
  export const availableSizes = ["500 ml", "300 ml", "100 ml"];
  
  // Mengekspor daftar produk lengkap
  export const products: Product[] = [
    // --- KATEGORI JUICE ---
    {
      id: 1,
      name: "Pure Taste",
      slug: "pure-taste",
      flavor: "Cucumber Flavor",
      description: "Crafted from nature's best, every bottle is a blend of pure ingredients and vibrant flavors.",
      imageSrc: "/suja-juice.png",
      prices: { "500 ml": 45000, "300 ml": 35000, "100 ml": 20000 },
      category: 'juice',
      bgColorStart: "#4EAC6D",
      bgColorEnd: "#288443",
    },
    {
      id: 2,
      name: "Red Energy",
      slug: "red-energy",
      flavor: "Strawberry Flavor",
      description: "A vibrant mix of ripe strawberries and beets, this juice is packed with antioxidants for your day.",
      imageSrc: "/juice-red.png",
      prices: { "500 ml": 48000, "300 ml": 38000, "100 ml": 22000 },
      category: 'juice',
      bgColorStart: "#E96443",
      bgColorEnd: "#904E95",
    },
    {
      id: 3,
      name: "Sunbeam",
      slug: "sunbeam",
      flavor: "Orange & Turmeric",
      description: "Get your daily dose of sunshine with this zesty blend of orange, carrot, and a hint of turmeric.",
      imageSrc: "/juice-orange.png",
      prices: { "500 ml": 42000, "300 ml": 32000, "100 ml": 18000 },
      category: 'juice',
      bgColorStart: "#F39C12",
      bgColorEnd: "#E74C3C",
    },
    // --- KATEGORI COFFEE ---
    {
      id: 4,
      name: "Morning Brew",
      slug: "morning-brew",
      flavor: "Arabica Beans",
      description: "A smooth, well-balanced coffee with notes of chocolate and a hint of citrus to start your day right.",
      imageSrc: "/coffee-arabica.png",
      prices: { "500 ml": 35000, "300 ml": 28000, "100 ml": 15000 },
      category: 'coffee',
      bgColorStart: "#D1B48C",
      bgColorEnd: "#4E342E",
    },
    {
      id: 5,
      name: "Iced Latte",
      slug: "iced-latte",
      flavor: "Espresso & Milk",
      description: "A refreshing classic, our Iced Latte is the perfect creamy pick-me-up for a warm afternoon.",
      imageSrc: "/coffee-latte.png",
      prices: { "500 ml": 38000, "300 ml": 30000, "100 ml": 17000 },
      category: 'coffee',
      bgColorStart: "#E0E0E0",
      bgColorEnd: "#8D6E63",
    },
  ];