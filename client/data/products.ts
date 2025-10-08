export type Category =
  | "Fruits & Légumes"
  | "Boissons"
  | "Epicerie"
  | "Boulangerie"
  | "Produits Laitiers"
  | "Viandes & Poissons"
  | "Hygiène";

export type Product = {
  id: string;
  name: string;
  price: number; // in local currency units
  image: string;
  category: Category;
  stock: number;
  perishable: boolean;
  rating: number; // 0-5
};

export const categories: Category[] = [
  "Fruits & Légumes",
  "Boissons",
  "Epicerie",
  "Boulangerie",
  "Produits Laitiers",
  "Viandes & Poissons",
  "Hygiène",
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Pommes Gala (1kg)",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?q=80&w=1200&auto=format&fit=crop",
    category: "Fruits & Légumes",
    stock: 42,
    perishable: true,
    rating: 4.5,
  },
  {
    id: "p2",
    name: "Baguette Tradition",
    price: 500,
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=1200&auto=format&fit=crop",
    category: "Boulangerie",
    stock: 120,
    perishable: true,
    rating: 4.8,
  },
  {
    id: "p3",
    name: "Lait Demi-écrémé (1L)",
    price: 900,
    image:
      "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=1200&auto=format&fit=crop",
    category: "Produits Laitiers",
    stock: 65,
    perishable: true,
    rating: 4.2,
  },
  {
    id: "p4",
    name: "Eau Minérale (6x1.5L)",
    price: 2200,
    image:
      "https://images.unsplash.com/photo-1566846129400-0a9b21823d5b?q=80&w=1200&auto=format&fit=crop",
    category: "Boissons",
    stock: 80,
    perishable: false,
    rating: 4.4,
  },
  {
    id: "p5",
    name: "Riz Basmati (5kg)",
    price: 6500,
    image:
      "https://images.unsplash.com/photo-1546530967-5f4e8650c809?q=80&w=1200&auto=format&fit=crop",
    category: "Epicerie",
    stock: 38,
    perishable: false,
    rating: 4.6,
  },
  {
    id: "p6",
    name: "Poulet Fermier (1.2kg)",
    price: 7800,
    image:
      "https://images.unsplash.com/photo-1604908554025-7f432b0fb96a?q=80&w=1200&auto=format&fit=crop",
    category: "Viandes & Poissons",
    stock: 22,
    perishable: true,
    rating: 4.1,
  },
  {
    id: "p7",
    name: "Gel Douche (500ml)",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1618411068064-37e08c50d294?q=80&w=1200&auto=format&fit=crop",
    category: "Hygiène",
    stock: 90,
    perishable: false,
    rating: 4.0,
  },
  {
    id: "p8",
    name: "Tomates (1kg)",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1546470427-eaa1c851c3cb?q=80&w=1200&auto=format&fit=crop",
    category: "Fruits & Légumes",
    stock: 55,
    perishable: true,
    rating: 4.3,
  },
];
