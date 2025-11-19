import Image from 'next/image';
import { Star } from 'lucide-react';
import { Countdown } from '@/components/Countdown';
import { imageUrls } from '@/lib/image-urls';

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

interface SaleData {
  discount: number;
  endDate: string;
  products: Product[];
}

interface SaleSectionProps {
  saleData: SaleData;
}

const formatPrice = (price: number): string => `$${price.toFixed(2)}`;

export default function SaleSection({ saleData }: SaleSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#9FA684] py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid gap-6 sm:gap-8 md:gap-10 lg:grid-cols-[4fr_6fr] lg:gap-12 xl:gap-16 items-end">

          <div className="relative flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="relative h-[350px] w-[245px] sm:h-[450px] sm:w-[315px] md:h-[550px] md:w-[385px] lg:h-[650px] lg:w-[455px] xl:h-[700px] xl:w-[490px]">
              <Image
                src={imageUrls.sale.woman}
                alt="Woman holding bottle"
                fill
                className="object-contain object-bottom drop-shadow-xl"
                priority
              />
            </div>
          </div>

          <div className="relative text-white flex flex-col gap-6 sm:gap-7 md:gap-8 lg:gap-10 lg:pl-6 xl:pl-8 justify-end pb-8 sm:pb-10 md:pb-12 lg:pb-16 order-1 lg:order-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 md:gap-6">
              <h2 className="text-center sm:text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold">
                {saleData.discount}%{' '}
                <span className="text-transparent" style={{ WebkitTextStroke: "2px white" }}>
                  SALE!
                </span>
              </h2>
              <Countdown endDate={saleData.endDate} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {saleData.products.map((product) => (
                <div key={product.id} className="flex gap-3 sm:gap-4 rounded-xl sm:rounded-2xl bg-white/95 p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg backdrop-blur-md">

                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 md:h-18 md:w-18 lg:h-20 lg:w-20 flex-shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-gray-100">
                    <div className="relative h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16">
                      <Image src={product.image} alt={product.name} fill className="object-contain" />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center min-w-0">
                    <p className="text-[9px] sm:text-[10px] md:text-xs uppercase text-gray-500 font-medium mb-0.5 sm:mb-1">
                      {product.category.replace('_', ' ')}
                    </p>
                    <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 leading-snug mb-1 sm:mb-2 line-clamp-2">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-200 text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 whitespace-nowrap">
                        {product.reviewCount} Review
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1 sm:gap-2">
                      {product.originalPrice && (
                        <span className="text-[10px] sm:text-xs md:text-sm line-through text-gray-400">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                      <span className="text-base sm:text-lg md:text-xl font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}