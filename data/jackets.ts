import { Jacket } from "@/types/jacket";

export const jackets: Jacket[] = [
  {
    id: 1,
    name: "Nike Nocta Ensemble",
    fill1: "#111111",
    fill2: "#1a1a1a",
    fill3: "#050505",
    price: "5,400 DA",
    bg: "#050505",
    tag: "Full Black",
    swatch: "#111111",
    desc: "Premium Nike Nocta ensemble featuring a lightweight tech tee and athletic shorts. Perfect for summer and training.",
    review: '"The best streetwear fit I own." — Karim R.',
    productType: "set",
    image: "/products/nocta_2.png",
    colorName: "Full Black"
  },
  {
    id: 2,
    name: "Nike Air Max Grey Ensemble",
    fill1: "#1a1a1a",
    fill2: "#222222",
    fill3: "#111111",
    price: "5,400 DA", // assuming similar price, can be updated by user
    bg: "#050505", // Keeping the dark background to match the Nocta design
    tag: "Grey",
    swatch: "#9e9e9e",
    desc: "Matching grey Nike Air Max hoodie and sweatpants. Comfortable and stylish for everyday wear.",
    review: '"Super comfortable and looks great!" — Amina T.',
    productType: "set",
    image: "/products/nike_grey_set.png",
    colorName: "Grey"
  }
];
