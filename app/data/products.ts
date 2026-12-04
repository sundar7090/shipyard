export type ProductArtwork =
  | "mug"
  | "pour-over"
  | "tote"
  | "lamp"
  | "notebook"
  | "bottle"
  | "planter"
  | "throw";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  material: string;
  artwork: ProductArtwork;
  artBackground: string;
  artColor: string;
  artAccent: string;
  label?: string;
};

export const products: Product[] = [
  {
    id: "sunday-ceramic-mug",
    name: "Sunday Ceramic Mug",
    price: 28,
    category: "Tabletop",
    description:
      "A quiet favorite for slow mornings. Hand-finished stoneware with a generous handle and a soft, speckled glaze.",
    image: "/products/sunday-ceramic-mug.jpg",
    material: "Hand-glazed stoneware",
    artwork: "mug",
    artBackground: "#e7d8c8",
    artColor: "#b66549",
    artAccent: "#f0e9df",
    label: "BESTSELLER",
  },
  {
    id: "slow-pour-set",
    name: "Slow Pour Set",
    price: 64,
    category: "Coffee & tea",
    description:
      "A simple ritual, made special. This ribbed ceramic dripper and glass carafe bring a little intention to your first cup.",
    image: "/products/slow-pour-set.jpg",
    material: "Glazed ceramic and borosilicate glass",
    artwork: "pour-over",
    artBackground: "#d9e2d7",
    artColor: "#7d927e",
    artAccent: "#f4f1e8",
    label: "A THOUGHTFUL GIFT",
  },
  {
    id: "market-day-tote",
    name: "Market Day Tote",
    price: 38,
    category: "Carry",
    description:
      "Room for the little things and the unexpected ones. A sturdy everyday carryall in naturally textured cotton canvas.",
    image: "/products/market-day-tote.jpg",
    material: "Recycled cotton canvas",
    artwork: "tote",
    artBackground: "#e9e3d3",
    artColor: "#657d6d",
    artAccent: "#d6b98b",
  },
  {
    id: "soft-glow-lamp",
    name: "Soft Glow Lamp",
    price: 118,
    category: "Lighting",
    description:
      "A warm pool of light for the end of the day. The compact silhouette feels at home on a bedside table or reading nook.",
    image: "/products/soft-glow-lamp.jpg",
    material: "Powder-coated steel",
    artwork: "lamp",
    artBackground: "#eadbc6",
    artColor: "#c28b56",
    artAccent: "#f7e9c9",
  },
  {
    id: "daily-pages-notebook",
    name: "Daily Pages Notebook",
    price: 22,
    category: "Desk",
    description:
      "A little space to think things through. Lay-flat binding and smooth, responsibly sourced paper for lists, plans, and ideas.",
    image: "/products/daily-pages-notebook.jpg",
    material: "Recycled paper with cloth cover",
    artwork: "notebook",
    artBackground: "#dfe3e8",
    artColor: "#58728b",
    artAccent: "#d9a293",
  },
  {
    id: "stillwater-bottle",
    name: "Stillwater Bottle",
    price: 42,
    category: "On the go",
    description:
      "Your everyday hydration, without the fuss. Double-wall insulation keeps drinks cold, and the wide mouth makes refills easy.",
    image: "/products/stillwater-bottle.jpg",
    material: "Recycled stainless steel",
    artwork: "bottle",
    artBackground: "#d7e4e3",
    artColor: "#668e8a",
    artAccent: "#f0eee3",
  },
  {
    id: "little-leaf-planter",
    name: "Little Leaf Planter",
    price: 34,
    category: "Home",
    description:
      "A happy home for your windowsill greenery. The gently rounded form comes with a matching saucer and a drainage hole.",
    image: "/products/little-leaf-planter.jpg",
    material: "Matte-finish ceramic",
    artwork: "planter",
    artBackground: "#e3e1cf",
    artColor: "#a36f53",
    artAccent: "#66816b",
  },
  {
    id: "cloud-soft-throw",
    name: "Cloud Soft Throw",
    price: 96,
    category: "Textiles",
    description:
      "A breathable layer for cool evenings and afternoon naps. Woven from soft recycled cotton with an easy, lived-in feel.",
    image: "/products/cloud-soft-throw.jpg",
    material: "Recycled cotton blend",
    artwork: "throw",
    artBackground: "#e7dce0",
    artColor: "#a56c7c",
    artAccent: "#d8b8a5",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}
