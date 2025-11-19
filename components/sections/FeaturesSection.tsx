import { Truck, CreditCard, BadgePercent, Headphones } from 'lucide-react';

export function FeaturesSection() {
  return (
    <section className="border-y py-6 md:py-8 lg:py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:gap-8">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center md:h-12 md:w-12 lg:h-14 lg:w-14">
              <Truck size={40} color="#6b704f" className="md:h-12 md:w-12 lg:h-12 lg:w-12" />
            </div>
            <div>
              <h3 className="mb-0.5 text-sm font-medium uppercase md:mb-1 md:text-base lg:text-lg">FREE SHIPPING</h3>
              <p className="text-xs text-gray md:text-sm lg:text-base">for orders over $130</p> 
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center md:h-12 md:w-12 lg:h-14 lg:w-14">
              <CreditCard size={40} color="#6b704f" className="md:h-12 md:w-12 lg:h-12 lg:w-12" />
            </div>
            <div>
              <h3 className="mb-0.5 text-sm font-medium uppercase md:mb-1 md:text-base lg:text-lg">PAYMENT & POLICY</h3>
              <p className="text-xs text-gray md:text-sm lg:text-base">Multiple payment methods.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center md:h-12 md:w-12 lg:h-14 lg:w-14">
              <BadgePercent size={40} color="#6b704f" className="md:h-12 md:w-12 lg:h-12 lg:w-12" />
            </div>
            <div>
              <h3 className="mb-0.5 text-sm font-medium uppercase md:mb-1 md:text-base lg:text-lg">MEMBER DISCOUNT</h3>
              <p className="text-xs text-gray md:text-sm lg:text-base">Get 15% off your order</p>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center md:h-12 md:w-12 lg:h-14 lg:w-14">
              <Headphones size={40} color="#6b704f" className="md:h-12 md:w-12 lg:h-12 lg:w-12" />
            </div>
            <div>
              <h3 className="mb-0.5 text-sm font-medium uppercase md:mb-1 md:text-base lg:text-lg">QUALITY SUPPORT</h3>
              <p className="text-xs text-gray md:text-sm lg:text-base">Support Options 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}