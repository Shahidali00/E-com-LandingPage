import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-dark py-4 md:py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:gap-0">
          <p className="text-center text-xs text-white md:text-left md:text-sm lg:text-base">
            Copyright© 2025 Blusho By RadiusTheme
          </p>
          <Image
            src="/images/payment-methods.png"
            alt="Payment methods: Stripe, PayPal, Visa, Bitcoin, Razorpay"
            width={290}
            height={20}
            className="h-4 w-auto md:h-5"
          />
        </div>
      </div>
    </footer>
  );
}