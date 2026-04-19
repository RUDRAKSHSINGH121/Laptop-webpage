export type ProductCategory = "Gaming" | "Student" | "Professional";

export type LaptopProduct = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  ram: string;
  gpu: string;
  cpu: string;
  storage: string;
  display: string;
  refreshRate: string;
  image: string;
  accent: string;
  description: string;
};

export const products: LaptopProduct[] = [
  {
    id: 1,
    slug: "nebula-x16",
    name: "Nebula X16",
    brand: "Aether",
    category: "Gaming",
    price: 2499,
    ram: "32GB DDR5",
    gpu: "RTX 5080",
    cpu: "Intel Core Ultra 9",
    storage: "2TB SSD",
    display: "16-inch Mini LED",
    refreshRate: "240Hz",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80",
    accent: "#53b7ff",
    description: "A flagship gaming machine with sculpted thermals, ultra-fast refresh, and desktop-grade graphics in a sleek chassis."
  },
  {
    id: 2,
    slug: "vector-air-14",
    name: "Vector Air 14",
    brand: "Nimbus",
    category: "Student",
    price: 1499,
    ram: "16GB LPDDR5X",
    gpu: "Integrated Arc",
    cpu: "Intel Core Ultra 7",
    storage: "1TB SSD",
    display: "14-inch OLED",
    refreshRate: "120Hz",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80",
    accent: "#8d4dff",
    description: "Ultralight mobility meets all-day battery life, perfect for creators, students, and fast-moving workflows."
  },
  {
    id: 3,
    slug: "onyx-pro-15",
    name: "Onyx Pro 15",
    brand: "Onyx",
    category: "Professional",
    price: 2199,
    ram: "32GB Unified",
    gpu: "Pro Studio GPU",
    cpu: "Neural X1 Pro",
    storage: "2TB SSD",
    display: "15.3-inch Retina XDR",
    refreshRate: "144Hz",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    accent: "#64f6ff",
    description: "Precision-built for design, development, and video pipelines with whisper-quiet performance under pressure."
  },
  {
    id: 4,
    slug: "hyperion-g17",
    name: "Hyperion G17",
    brand: "Aether",
    category: "Gaming",
    price: 2899,
    ram: "64GB DDR5",
    gpu: "RTX 5090",
    cpu: "AMD Ryzen 9 HX",
    storage: "4TB SSD",
    display: "17-inch QHD",
    refreshRate: "300Hz",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1000&q=80",
    accent: "#7c67ff",
    description: "Command a cinematic 17-inch battlestation with elite cooling, mechanical tactility, and zero-compromise power."
  },
  {
    id: 5,
    slug: "studio-flow-13",
    name: "Studio Flow 13",
    brand: "Nimbus",
    category: "Student",
    price: 1299,
    ram: "16GB LPDDR5",
    gpu: "Integrated Radeon AI",
    cpu: "AMD Ryzen AI 7",
    storage: "1TB SSD",
    display: "13.5-inch Touch OLED",
    refreshRate: "90Hz",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80",
    accent: "#79d7ff",
    description: "A premium portable with pen-ready display, instant wake, and efficient AI acceleration for lectures or freelance work."
  },
  {
    id: 6,
    slug: "atlas-work-16",
    name: "Atlas Work 16",
    brand: "Onyx",
    category: "Professional",
    price: 2599,
    ram: "48GB DDR5",
    gpu: "RTX 5000 Ada",
    cpu: "Intel Xeon Mobile",
    storage: "4TB SSD",
    display: "16-inch 4K IPS",
    refreshRate: "165Hz",
    image: "https://images.unsplash.com/photo-15312971216e5-21d41865fb17?auto=format&fit=crop&w=1000&q=80",
    accent: "#4fe3ff",
    description: "Enterprise-grade reliability and studio-class acceleration for rendering, simulations, and mission-critical multitasking."
  }
];

export const brands = Array.from(new Set(products.map((product) => product.brand)));

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
