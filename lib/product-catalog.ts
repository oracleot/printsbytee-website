import productsData from "@/data/products.json";
import productsPart2 from "@/data/products-part-2.json";
import productsPart3 from "@/data/products-part-3.json";
import newProductsData from "@/data/new-products.json";
import bellaProductsData from "@/data/bella-products.json";
import noraTiwaProductsData from "@/data/nora-tiwa-products.json";
import type { Product } from "./product-types";

export const legacyProducts = [...productsData, ...productsPart2, ...productsPart3];

const existingProducts = legacyProducts.map((product) => ({
  ...product,
  isNew: false,
}));

const latestProducts = [...newProductsData, ...noraTiwaProductsData].map((product) => ({
  ...product,
  detailsPending: true,
  isNew: true,
}));

const bubuCategories = new Set(["bubu-dress", "kora-bubu", "hawa-bubu"]);

export const products: Product[] = ([...existingProducts, ...latestProducts, ...bellaProductsData] as Product[])
  .map((product) => bubuCategories.has(product.category)
    ? { ...product, category: "bubu", sizeChartCategory: product.category }
    : product);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((product) => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getNewProducts(): Product[] {
  return products.filter((product) => product.isNew);
}
