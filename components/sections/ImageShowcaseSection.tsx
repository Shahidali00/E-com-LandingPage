import Image from 'next/image';

export function ImageShowcaseSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px]">
        <Image
          src="/images/ImageShowcase1.jpg"
          alt="Cosmetic products showcase"
          fill
          className="object-cover"
        />
      </div>
      <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px]">
        <Image
          src="/images/ImageShowcase2.png"
          alt="Woman with plant natural beauty"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}