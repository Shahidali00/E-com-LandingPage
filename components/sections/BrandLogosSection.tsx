export function BrandLogosSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-12">
          {['CHANEAL', 'MAKOVER', 'LA MODE', 'GLAMOR', 'HEENA', 'ORANGE'].map((brand) => (
            <div key={brand} className="text-2xl font-light text-gray-light">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}