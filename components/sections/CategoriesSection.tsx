import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryCard } from '@/components/CategoryCard';

type ProductCategory = "body_lotion" | "beauty_glow" | "cosmetics" | "face_wash" | "hair_style";

interface Category {
  id: string;
  name: string;
  slug: ProductCategory;
  productCount: number;
  image: string;
}

interface CategoriesSectionProps {
  categories: Category[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="bg-white py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-3 flex flex-col items-center text-center md:mb-4">
          <p className="text-xs font-medium uppercase tracking-wider text-primary md:text-sm">
            TOP SEARCH CATEGORIES
          </p>
        </div>
        <h2 className="mb-8 text-center text-2xl font-medium md:mb-10 md:text-3xl lg:mb-12 lg:text-4xl">
          Shop by Categories
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-3 md:mt-10 md:gap-4 lg:mt-12">
          <button className="rounded-md border border-gray-lighter p-1.5 transition-colors hover:border-primary hover:bg-gray-bg md:p-2">
            <ChevronLeft className="h-4 w-4 text-gray md:h-5 md:w-5" />
          </button>
          <div className="flex items-center gap-1.5 md:gap-2">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className={`h-[2px] transition-all ${
                  i === 0 ? 'w-6 bg-primary md:w-8' : 'w-1.5 bg-gray-lighter md:w-2'
                }`}
              />
            ))}
          </div>
          <button className="rounded-md border border-gray-lighter p-1.5 transition-colors hover:border-primary hover:bg-gray-bg md:p-2">
            <ChevronRight className="h-4 w-4 text-gray md:h-5 md:w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}