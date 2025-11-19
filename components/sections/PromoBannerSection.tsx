export function PromoBannerSection() {
  const promoMessages = [
    "+ GRAND OPENING OFFERS: SALE IS NOW ON UP TO 70% OFF",
    "+ 15% DISCOUNT THIS OFFER VALID TILL JANUARY 2025",
    "+ LIMITED TIME OFFER! HURRY UP! HURRY"
  ];

  return (
    <section className="overflow-hidden bg-primary py-3 sm:py-4">
      <div className="relative flex">
        {[...Array(4)].map((_, setIndex) => (
          <div 
            key={setIndex}
            className="flex animate-scroll-fast whitespace-nowrap"
            aria-hidden={setIndex > 0}
          >
            {promoMessages.map((message, index) => (
              <span 
                key={`${setIndex}-${index}`} 
                className="px-4 text-[10px] font-medium uppercase tracking-wider text-white sm:px-6 sm:text-xs md:px-10 md:text-sm lg:px-14"
              >
                {message}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}