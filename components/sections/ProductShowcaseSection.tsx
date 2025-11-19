import Image from 'next/image';

export function ProductShowcaseSection() {
  return (
    <section className="py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="group relative h-[400px] w-full overflow-hidden sm:h-[450px] md:h-[520px]">
            <Image 
              src="/images/essential-oil.png" 
              alt="Essential Oil Products" 
              fill 
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-between px-4 py-8 text-center text-white sm:px-6 sm:py-10 md:px-8 md:py-12">
              <h3 className="border-b-2 border-white pb-1.5 text-2xl font-normal tracking-wide sm:pb-2 sm:text-3xl md:text-4xl">
                Essential Oil
              </h3>
              <div className="bg-primary/80 px-6 py-2 text-sm font-normal tracking-widest backdrop-blur-sm sm:px-8 sm:py-2.5 md:px-10 md:py-3 md:text-base">
                SALE 30% OFF
              </div>
              <button className="h-11 w-40 bg-white text-sm font-semibold tracking-widest text-black transition-colors hover:bg-primary hover:text-white sm:h-12 sm:w-44 md:h-[52px] md:w-[184px] md:text-base">
                SHOP NOW
              </button>
            </div>
          </div>

          <div className="group relative h-[400px] w-full overflow-hidden sm:h-[450px] md:h-[520px]">
            <Image 
              src="/images/cosmetics.png" 
              alt="Cosmetics Products" 
              fill 
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-between px-4 py-8 text-center text-white sm:px-6 sm:py-10 md:px-8 md:py-12">
              <h3 className="border-b-2 border-white pb-1.5 text-2xl font-normal tracking-wide sm:pb-2 sm:text-3xl md:text-4xl">
                Cosmetics
              </h3>
              <div className="bg-primary/80 px-6 py-2 text-sm font-normal tracking-widest backdrop-blur-sm sm:px-8 sm:py-2.5 md:px-10 md:py-3 md:text-base">
                SALE 10% OFF
              </div>
              <button className="h-11 w-40 bg-white text-sm font-semibold tracking-widest text-black transition-colors hover:bg-primary hover:text-white sm:h-12 sm:w-44 md:h-[52px] md:w-[184px] md:text-base">
                SHOP NOW
              </button>
            </div>
          </div>

          <div className="group relative h-[400px] w-full overflow-hidden sm:h-[450px] md:col-span-2 md:h-[520px] lg:col-span-1">
            <Image 
              src="/images/moisturizer-cream.png" 
              alt="Moisturizer Cream Products" 
              fill 
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-between px-4 py-8 text-center text-white sm:px-6 sm:py-10 md:px-8 md:py-12">
              <h3 className="border-b-2 border-white pb-1.5 text-2xl font-normal tracking-wide sm:pb-2 sm:text-3xl md:text-4xl">
                Moisturizer Cream
              </h3>
              <div className="bg-primary/80 px-6 py-2 text-sm font-normal tracking-widest backdrop-blur-sm sm:px-8 sm:py-2.5 md:px-10 md:py-3 md:text-base">
                SALE 40% OFF
              </div>
              <button className="h-11 w-40 bg-white text-sm font-semibold tracking-widest text-black transition-colors hover:bg-primary hover:text-white sm:h-12 sm:w-44 md:h-[52px] md:w-[184px] md:text-base">
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}