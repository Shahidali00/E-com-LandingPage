import Image from 'next/image';
import { Heart, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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

interface ProductCardProps {
  product: Product;
}

const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

const formatRating = (rating: number): string => {
  return `(${rating.toFixed(2)})`;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group relative overflow-hidden border-0 shadow-none transition-transform hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-gray-bg">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <button 
          className="absolute right-2 top-2 rounded-full bg-white p-1.5 shadow-md transition-colors hover:bg-primary hover:text-white sm:right-3 sm:top-3 sm:p-2"
          aria-label="Add to wishlist"
        >
          <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
        </button>
      </div>
      
      <div className="p-2 sm:p-3 md:p-4">
        <Badge variant="secondary" className="mb-1.5 text-[10px] font-medium uppercase sm:mb-2 sm:text-xs">
          {product.category.replace('_', ' ')}
        </Badge>
        
        <div className="mb-1.5 flex items-center gap-1.5 sm:mb-2 sm:gap-2">
          {product.originalPrice && (
            <span className="text-xs text-gray-lighter line-through sm:text-sm">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-base font-medium uppercase text-dark sm:text-lg md:text-xl">
            {formatPrice(product.price)}
          </span>
        </div>
        
        <h3 className="mb-1.5 line-clamp-2 text-sm font-medium capitalize sm:mb-2 sm:text-base md:text-lg">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 sm:h-4 sm:w-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-primary text-primary'
                    : 'text-gray-lighter'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-light sm:text-sm">
            {formatRating(product.rating)}
          </span>
        </div>
      </div>
    </Card>
  );
}