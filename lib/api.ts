import { imageUrls } from './image-urls';


export type ProductCategory = "body_lotion" | "beauty_glow" | "cosmetics" | "face_wash" | "hair_style";
export type BlogCategory = "beauty_glow" | "cosmetics" | "body_lotion";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: ProductCategory;
  productCount: number;
  image: string;
}

export interface SaleData {
  discount: number;
  endDate: string;
  products: Product[];
}

export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  author: {
    name: string;
    role: string;
    image: string;
  };
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: BlogCategory;
  date: string;
  commentCount: number;
  image: string;
}


const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';


async function fetchAppData() {
  const res = await fetch(`${BASE_URL}/data/app-data.json`, { 
    cache: 'no-store' 
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch app data');
  }
  
  return res.json();
}

export async function getProducts(): Promise<Product[]> {
  const data = await fetchAppData();
  
  return data.products.map((p: Product, i: number) => ({
    ...p,
    image: imageUrls.products[(i + 1) as keyof typeof imageUrls.products] || imageUrls.products[1]
  }));
}

export async function getNewArrivals(): Promise<Product[]> {
  const products = await getProducts();
  return products.slice(0, 4);
}


export async function getHotSellingProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.slice(4, 10);
}

export async function getCategories(): Promise<Category[]> {
  const data = await fetchAppData();
  
  return data.categories.map((c: Category) => ({
    ...c,
    image: imageUrls.categories[c.slug as keyof typeof imageUrls.categories]
  }));
}

export async function getSaleData(): Promise<SaleData> {
  const data = await fetchAppData();
  
  return {
    ...data.sale,
    products: data.sale.products.map((p: Product, i: number) => ({
      ...p,
      image: imageUrls.products[(i + 5) as keyof typeof imageUrls.products] || imageUrls.products[1]
    }))
  };
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await fetchAppData();
  return data.testimonials;
}

export async function getBlogs(): Promise<BlogPost[]> {
  const data = await fetchAppData();
  
  return data.blogs.map((b: BlogPost, i: number) => ({
    ...b,
    image: imageUrls.blogs[(i + 1) as keyof typeof imageUrls.blogs]
  }));
}