import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { ProductShowcaseSection } from '@/components/sections/ProductShowcaseSection';
import { CategoriesSection } from '@/components/sections/CategoriesSection';
import { BrandStorySection } from '@/components/sections/BrandStorySection';
import { NewArrivalsSection } from '@/components/sections/NewArrivalsSection';
import { ScrollingBrandsSection } from '@/components/sections/ScrollingBrandsSection';
import { ImageShowcaseSection } from '@/components/sections/ImageShowcaseSection';
import { PromoBannerSection } from '@/components/sections/PromoBannerSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { HotSellingSection } from '@/components/sections/HotSellingSection';


import {
  getNewArrivals,
  getHotSellingProducts,
  getCategories,
  getSaleData,
  getTestimonials,
  getBlogs
} from '@/lib/api';
import SaleSection from '@/components/sections/SaleSection';

export default async function HomePage() {

  const newArrivals = await getNewArrivals();
  const hotSellingProducts = await getHotSellingProducts();
  const categories = await getCategories();
  const saleData = await getSaleData();
  const testimonials = await getTestimonials();
  const blogs = await getBlogs();

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ProductShowcaseSection />
      <CategoriesSection categories={categories} />
      <BrandStorySection />
      <NewArrivalsSection products={newArrivals} />
      <ScrollingBrandsSection />
      <SaleSection saleData={saleData} />
      <HotSellingSection products={hotSellingProducts} />
      <ImageShowcaseSection />
      <PromoBannerSection />
      <TestimonialsSection testimonials={testimonials} />
      <BlogSection blogs={blogs} />
      <Footer />
    </div>
  );
}