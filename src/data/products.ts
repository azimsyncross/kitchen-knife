import productPan from "@/assets/product-pan.jpg";
import productSaucepan from "@/assets/product-saucepan.jpg";
import productStockpot from "@/assets/product-stockpot.jpg";
import productBakeware from "@/assets/product-bakeware.jpg";
import productSet from "@/assets/product-set.jpg";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    name: '10" Stainless Steel Fry Pan',
    slug: "10-stainless-steel-fry-pan",
    category: "Stainless Steel",
    price: 79.95,
    originalPrice: 99.95,
    image: productPan,
    images: [productPan],
    rating: 4.8,
    reviewCount: 234,
    description: "Our signature fry pan crafted from premium 5-ply stainless steel. Perfect heat distribution and a stay-cool handle make this pan a kitchen essential.",
    features: ["5-ply stainless steel construction", "Stay-cool riveted handle", "Oven safe to 500°F", "Dishwasher safe", "Made in USA"],
    inStock: true,
  },
  {
    id: "2",
    name: "3 Qt Nonstick Saucepan",
    slug: "3-qt-nonstick-saucepan",
    category: "Nonstick",
    price: 64.95,
    image: productSaucepan,
    images: [productSaucepan],
    rating: 4.7,
    reviewCount: 189,
    description: "Premium nonstick saucepan with PFOA-free coating. Ideal for sauces, soups, and everyday cooking.",
    features: ["PFOA-free nonstick coating", "Hard-anodized aluminum", "Glass lid included", "Oven safe to 400°F", "Made in USA"],
    inStock: true,
  },
  {
    id: "3",
    name: "8 Qt Stainless Steel Stock Pot",
    slug: "8-qt-stainless-steel-stock-pot",
    category: "Stainless Steel",
    price: 119.95,
    originalPrice: 149.95,
    image: productStockpot,
    images: [productStockpot],
    rating: 4.9,
    reviewCount: 312,
    description: "Large capacity stock pot perfect for soups, stews, and pasta. Features our signature 5-ply construction for even heating.",
    features: ["5-ply stainless steel", "Tempered glass lid", "Capacity markings", "Stay-cool handles", "Made in USA"],
    inStock: true,
  },
  {
    id: "4",
    name: "Bakeware Essentials Set",
    slug: "bakeware-essentials-set",
    category: "Bakeware",
    price: 89.95,
    image: productBakeware,
    images: [productBakeware],
    rating: 4.6,
    reviewCount: 156,
    description: "Everything you need for baking. Includes cookie sheet, muffin pan, cake pan, and loaf pan.",
    features: ["Heavy-gauge steel", "Nonstick coating", "Dishwasher safe", "Even heat distribution", "Made in USA"],
    inStock: true,
  },
  {
    id: "5",
    name: "10-Piece Stainless Steel Set",
    slug: "10-piece-stainless-steel-set",
    category: "Cookware Sets",
    price: 449.95,
    originalPrice: 599.95,
    image: productSet,
    images: [productSet],
    rating: 4.9,
    reviewCount: 478,
    description: "The complete kitchen solution. Our best-selling 10-piece set includes everything from fry pans to stock pots.",
    features: ["5-ply stainless steel", "10 essential pieces", "Lifetime warranty", "Oven & dishwasher safe", "Made in USA"],
    inStock: true,
  },
  {
    id: "6",
    name: '12" Stainless Steel Skillet',
    slug: "12-stainless-steel-skillet",
    category: "Stainless Steel",
    price: 99.95,
    image: productPan,
    images: [productPan],
    rating: 4.8,
    reviewCount: 201,
    description: "Our largest skillet for family-sized meals. Premium 5-ply construction ensures perfect results every time.",
    features: ["5-ply stainless steel", "Extra-large cooking surface", "Stay-cool handle", "Oven safe to 500°F", "Made in USA"],
    inStock: true,
  },
];

export const categories = [
  { name: "Stainless Steel", slug: "stainless-steel" },
  { name: "Nonstick", slug: "nonstick" },
  { name: "Bakeware", slug: "bakeware" },
  { name: "Cookware Sets", slug: "cookware-sets" },
];

export const reviews = [
  {
    id: "1",
    author: "Sarah M.",
    rating: 5,
    text: "Best cookware I've ever owned. The quality is incredible and everything cooks so evenly. Worth every penny!",
    date: "2026-02-15",
  },
  {
    id: "2",
    author: "James K.",
    rating: 5,
    text: "Replaced all my old pans with this set. The difference is night and day. Professional quality at a fair price.",
    date: "2026-01-22",
  },
  {
    id: "3",
    author: "Maria L.",
    rating: 4,
    text: "Beautiful cookware that performs as well as it looks. The stainless steel finish is stunning.",
    date: "2026-03-01",
  },
];
