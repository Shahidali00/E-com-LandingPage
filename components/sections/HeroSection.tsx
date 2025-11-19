import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gray-bg pb-0 pt-24 md:pt-32 lg:pt-40" style={{ backgroundImage: 'url(/images/hero-bg.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-12 lg:grid-cols-2">
          <div className="flex flex-col justify-center space-y-4 text-center md:space-y-6 lg:text-left">
            <div className="text-xs font-medium uppercase tracking-wider text-primary md:text-sm">
              + BEAUTY & SKIN CARE
            </div>
            <h1 className="text-4xl font-medium leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
              High Cosmetics<br />Product For You
            </h1>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-gray md:text-base lg:mx-0 lg:max-w-none">
              Borem Ipsum Dolor Sit Amet, Vim Id Assentior Moderatius Nelig
              Endis Iuvaret Est Per Et Inani Alienum.
            </p>
            <div className="mt-4 md:mt-6">
              <Button className="btn-primary">SEE ALL COLLECTION</Button>
            </div>
          </div>
          <div className="relative mx-auto h-[400px] w-full max-w-[400px] sm:h-[500px] sm:max-w-[460px] md:h-[600px] md:max-w-[550px] lg:h-[666px] lg:max-w-[610px]">
            <Image
              src="/images/hero-product.png"
              alt="Woman with curly hair holding cosmetic product"
              fill
              className="object-contain"
              style={{ backgroundColor: 'transparent' }}
              priority
            />
          </div>
        </div>
   </div>
   </section>
  );
}

