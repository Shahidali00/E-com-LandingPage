type ProductCategory = "body_lotion" | "beauty_glow" | "cosmetics" | "face_wash" | "hair_style";

interface Category {
  id: string;
  name: string;
  slug: ProductCategory;
  productCount: number;
  image: string;
}

interface CategoryCardProps {
  category: Category;
}

const categoryImageUrls: Record<string, string> = {
  beauty_glow: 'https://images.pexels.com/photos/16441669/pexels-photo-16441669.jpeg',
  body_lotion: 'https://images.pexels.com/photos/7020265/pexels-photo-7020265.jpeg',
  cosmetics: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxjb3NtZXRpY3MlMjBtYWtldXAlMjBleWVsaW5lciUyMGJlYXV0eSUyMHRvb2xzfGVufDB8Mnx8fDE3NjM0Njg1NDZ8MA&ixlib=rb-4.1.0&q=85',
  face_wash: 'https://images.unsplash.com/photo-1519084278803-b94f11e1c63b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHx3b21hbiUyMHBvcnRyYWl0JTIwYmVhdXR5JTIwZ2xvd2luZyUyMHNraW58ZW58MHwyfHx8MTc2MzQ2ODU0Nnww&ixlib=rb-4.1.0&q=85',
  hair_style: 'https://images.pexels.com/photos/1447885/pexels-photo-1447885.jpeg',
};

const categoryImageAttribution: Record<string, string> = {
  beauty_glow: 'Moni Rathnak on Pexels - woman applying white face cream or beauty glow product to her face, skincare routine, beauty treatment',
  body_lotion: 'Yan Krukau on Pexels - woman with towel on head applying body lotion, outdoor setting, natural beauty, spa treatment',
  cosmetics: 'Shamblen Studios on Unsplash - cosmetics makeup products including eyeliner pencils brushes on beige background, beauty tools',
  face_wash: 'Mohamed Nohassi on Unsplash - woman with face wash or skincare product, beauty portrait, glowing skin, makeup details',
  hair_style: 'Ogo Johnson on Pexels - woman with styled hair, hair styling, beauty portrait, hair care product',
};

const categoryPlaceholderColors: Record<string, string> = {
  beauty_glow: '#D2B7A4',
  body_lotion: '#BA9E92',
  cosmetics: '#f3d9c0',
  face_wash: '#d9d9d9',
  hair_style: '#B3A798',
};

export function CategoryCard({ category }: CategoryCardProps) {
  const imageUrl = categoryImageUrls[category.slug] || category.image;
  const attribution = categoryImageAttribution[category.slug] || category.name;
  const placeholderColor = categoryPlaceholderColors[category.slug] || '#f3f3f0';

  return (
    <div className="group relative flex flex-col items-center">
      <div className="relative h-[160px] w-[160px] overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105 sm:h-[180px] sm:w-[180px] md:h-[200px] md:w-[200px] lg:h-[220px] lg:w-[220px]">
        <img
          src={imageUrl}
          alt={attribution}
          className="h-full w-full object-cover"
          style={{ backgroundColor: placeholderColor }}
          width={220}
          height={220}
        />
        <div className="absolute inset-0  from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        <div className="absolute bottom-3 left-1/2 w-[75%] -translate-x-1/2 transform rounded-full bg-white px-2 py-1 shadow-lg transition-all duration-300 group-hover:shadow-xl sm:bottom-4 sm:px-3 sm:py-1.5 md:px-4 md:py-2">
          <h3 className="mb-0.5 text-center text-xs font-medium capitalize leading-tight text-dark sm:text-sm md:text-base lg:text-lg">
            {category.name}
          </h3>
          <p className="text-center text-[9px] font-normal uppercase leading-tight tracking-wide text-gray-light sm:text-[10px] md:text-xs">
            {category.productCount} PRODUCT{category.productCount !== 1 ? 'S' : ''}
          </p>
        </div>
      </div>
    </div>
  );
}