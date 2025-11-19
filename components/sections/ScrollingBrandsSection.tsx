import Image from 'next/image';

export function ScrollingBrandsSection() {
  const items = [
    'Authentic Cosmetic Products',
    '100% Reliable Skin Care Products',
    'Organic Facewash',
  ];

  return (
    <section className="overflow-hidden bg-white py-6 mb-4 sm:py-8">
      <div className="relative flex">
        <div className="flex animate-scroll items-center gap-4 sm:gap-6 md:gap-8">
          {items.map((text, i) => (
            <div key={`first-${i}`} className="flex items-center gap-4 sm:gap-6 md:gap-8">
              <span className="whitespace-nowrap text-2xl font-medium text-primary sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">{text}</span>
              <div className="relative h-10 w-10 overflow-hidden rounded-full sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16">
                <Image
                  src={`https://i.pravatar.cc/64?u=brand-${i}`}
                  alt="Brand avatar"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex animate-scroll items-center gap-4 sm:gap-6 md:gap-8" aria-hidden="true">
          {items.map((text, i) => (
            <div key={`second-${i}`} className="flex items-center gap-4 sm:gap-6 md:gap-8">
              <span className="whitespace-nowrap text-2xl font-medium text-primary sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">{text}</span>
              <div className="relative h-10 w-10 overflow-hidden rounded-full sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16">
                <Image
                  src={`https://i.pravatar.cc/64?u=brand-${i}`}
                  alt="Brand avatar"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}