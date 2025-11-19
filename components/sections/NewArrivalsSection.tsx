import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';

type ProductCategory = "body_lotion" | "beauty_glow" | "cosmetics" | "face_wash" | "hair_style";

interface Product {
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

interface NewArrivalsSectionProps {
  products: Product[];
}

export function NewArrivalsSection({ products }: NewArrivalsSectionProps) {
  return (
    <section className="bg-white py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between md:mb-8 lg:mb-12">
          <h2 className="text-2xl font-medium md:text-3xl lg:text-4xl">Explore New Arrivals</h2>
          <div className="flex gap-2 md:gap-4">
            <button className="rounded-md border border-gray-lighter p-1.5 hover:border-primary md:p-2">
              <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
            </button>
            <button className="rounded-md border border-gray-lighter p-1.5 hover:border-primary md:p-2">
              <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}