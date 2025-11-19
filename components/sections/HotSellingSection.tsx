import Image from 'next/image';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Types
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

interface HotSellingProductCardProps {
  product: Product;
}

const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

function HotSellingProductCard({ product }: HotSellingProductCardProps) {
  return (
    <div className="flex gap-3 rounded-2xl bg-gray-bg p-3 sm:gap-4 sm:p-4 md:gap-5 md:p-5">
      <div className="relative h-[100px] w-[100px] flex-shrink-0 overflow-hidden rounded-xl sm:h-[120px] sm:w-[120px] md:h-[140px] md:w-[140px]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="flex flex-1 flex-col justify-center gap-1.5 sm:gap-2">
        <p className="text-label">
          {product.category.replace('_', ' ')}
        </p>
        <h3 className="heading-sm line-clamp-1">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'fill-[#FFD700] text-[#FFD700]'
                    : 'fill-gray-lighter text-gray-lighter'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-light">
            {product.reviewCount} Review
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          {product.originalPrice && (
            <span className="text-sm text-gray-lighter line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-price">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </div>
  );
}

interface HotSellingSectionProps {
  products: Product[];
}

export function HotSellingSection({ products }: HotSellingSectionProps) {
  const leftProducts = products.slice(0, 3);
  const rightProducts = products.slice(3, 6);

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 md:py-20 lg:py-24">
      {/* Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 md:mb-12 md:flex-row md:items-center md:gap-6">
        <div className="max-w-xl">
          <h2 className="mb-2 text-2xl font-medium sm:mb-3 sm:text-3xl md:text-4xl lg:text-5xl">
            Hot Selling Products
          </h2>
          <p className="text-sm leading-relaxed text-gray-light sm:text-base md:text-lg">
            Hen An Unknown Printer Took Galley Type And Scrambled
          </p>
        </div>
        <Button 
          variant="outline" 
          className="rounded-md border-2 border-gray-lighter bg-gray-bg px-6 py-3 text-xs font-medium uppercase tracking-wider text-dark sm:px-8 sm:py-4 sm:text-sm md:px-10 md:py-5"
        >
          SEE ALL PRODUCTS
        </Button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-[1fr_auto_1fr]">
        {/* Left Column - 3 Products */}
        <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          {leftProducts.map((product) => (
            <HotSellingProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Center - Promotional Image */}
        <div className="relative mx-auto h-[400px] w-full overflow-hidden rounded-2xl sm:h-[500px] md:h-[600px] lg:w-[380px] xl:w-[420px]">
          <Image
            src="/images/Hot-Selling- center.png"
            alt="Affordable Skin Cream - Alena Darmel on Pexels"
            fill
            className="object-cover"
            style={{ backgroundColor: '#907A6F' }}
            priority
          />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="mb-6 inline-block bg-white px-6 py-3 shadow-xl sm:mb-8 sm:px-8 sm:py-4">
              <h3 className="text-center text-xl font-medium sm:text-2xl md:text-3xl">
                Affordable Skin
              </h3>
              <div className="mx-auto mt-1 h-0.5 w-3/4 bg-dark"></div>
              <h3 className="mt-1 text-center text-xl font-medium sm:text-2xl md:text-3xl">
                Cream
              </h3>
            </div>
            
            <Button 
              size="lg" 
              className="rounded-md bg-[#6b704f] px-6 py-3 text-xs font-medium uppercase tracking-wider text-white shadow-lg transition-all hover:bg-[#5a5e42] sm:px-8 sm:py-4 sm:text-sm md:px-10 md:py-5"
            >
              SHOP NOW
            </Button>
          </div>
        </div>

        {/* Right Column - 3 Products */}
        <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          {rightProducts.map((product) => (
            <HotSellingProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}