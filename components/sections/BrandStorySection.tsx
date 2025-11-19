import Image from 'next/image';

export function BrandStorySection() {
  return (
    <section className="py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-3 flex flex-col items-center text-center md:mb-4">
          <p className="text-xs font-medium uppercase tracking-wider text-primary md:text-sm">
            EMPOWER YOUR SKIN CARE
          </p>
        </div>
        <h2 className="mb-3 flex flex-wrap items-center justify-center gap-1.5 text-center text-lg font-medium leading-tight sm:gap-2 sm:text-xl md:mb-4 md:gap-3 md:text-2xl lg:text-3xl xl:text-4xl">
          Blusho Is A <span className="text-primary">Cosmetic Brand</span> Dedicated To Beauty{' '}
          <span className="relative inline-block h-6 w-6 overflow-hidden rounded-full sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-12 lg:w-12">
            <Image
              src="https://i.pravatar.cc/48?u=beauty-innovation"
              alt="Avatar"
              fill
              className="object-cover"
            />
          </span>
          <span className="text-primary">Innovation,</span>
        </h2>
        <p className="mb-6 flex flex-wrap items-center justify-center gap-1.5 text-center text-lg font-normal leading-tight sm:gap-2 sm:text-xl md:mb-10 md:gap-3 md:text-2xl lg:mb-12 lg:text-3xl xl:text-4xl">
          Offering High-Quality{' '}
          <span className="relative inline-block h-6 w-6 overflow-hidden rounded-full sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-12 lg:w-12">
            <Image
              src="https://i.pravatar.cc/48?u=skin-friendly"
              alt="Avatar"
              fill
              className="object-cover"
            />
          </span>
          <span className="text-primary">Skin-Friendly Makeup</span> And Skincare{' '}
          <span className="relative inline-block h-6 w-6 overflow-hidden rounded-full sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-12 lg:w-12">
            <Image
              src="https://i.pravatar.cc/48?u=products"
              alt="Avatar"
              fill
              className="object-cover"
            />
          </span>
          <span className="text-primary">Products</span>
        </p>
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 md:gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative h-[300px] w-full sm:h-[400px] md:h-[450px] lg:h-[490px]">
            <Image
              src="/images/BrandStory1.png"
              alt="Woman with eye patches smiling"
              fill
              className="rounded-xl object-cover md:rounded-2xl"
            />
          </div>
          <div className="relative h-[300px] w-full sm:h-[400px] md:h-[450px] lg:h-[490px]">
            <Image
              src="/images/BrandStory2.jpg"
              alt="Brand story with circular text design"
              fill
              className="rounded-xl object-cover md:rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}