'use client';

import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

// Types
interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  author: {
    name: string;
    role: string;
    image: string;
  };
  image: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const handlePrevious = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="bg-gray-bg py-12 md:py-20 lg:py-28">
      <div className="container mx-auto px-4">

        <div className="mb-3 text-center">
          <p className="text-small text-gray-light">
            WHAT CLIENTS ARE SAYING
          </p>
        </div>
        <h2 className="heading-lg mb-8 text-center md:mb-12 lg:mb-16">
          Top Reviews Over The Globe
        </h2>

        <div className="mx-auto max-w-[1140px]">
          <div className="flex flex-col gap-6 md:gap-8 lg:flex-row">

            <div className="relative h-[300px] w-full overflow-hidden rounded-2xl md:h-[350px] lg:h-[406px] lg:w-[406px] lg:rounded-3xl">
              <Image
                src={currentTestimonial.image}
                alt="Customer testimonial"
                fill
                className="object-cover transition-opacity duration-500"
                priority
              />
            </div>
            
            <div className="relative flex min-h-[400px] w-full flex-col items-center justify-center rounded-2xl bg-white p-8 md:p-12 lg:h-[406px] lg:w-[704px] lg:rounded-3xl lg:p-16">

              <button
                onClick={handlePrevious}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-lg border-2 border-gray-300 bg-white p-2.5 text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:shadow md:left-4 md:rounded-xl md:p-3"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} className="md:h-5 md:w-5" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-lg border-2 border-gray-300 bg-white p-2.5 text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:shadow md:right-4 md:rounded-xl md:p-3"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} className="md:h-5 md:w-5" />
              </button>

              <div 
                key={currentTestimonial.id}
                className={`w-full px-2 md:px-4 ${direction === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}
              >
                <div className="mb-6 flex justify-center gap-1 md:mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="h-5 w-5 fill-primary text-primary md:h-6 md:w-6" 
                    />
                  ))}
                </div>
                
                <p className="text-body mb-8 text-center text-gray md:mb-10">
                  &ldquo; {currentTestimonial.quote} &rdquo;
                </p>
                
                <div className="flex items-center justify-center gap-3 md:gap-4">
                  <div className="relative h-14 w-14  overflow-hidden rounded-full bg-pink-100 md:h-16 md:w-16">
                    <Image
                      src={currentTestimonial.author.image}
                      alt={currentTestimonial.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <div className="heading-sm">
                      {currentTestimonial.author.name}
                    </div>
                    <div className="text-body text-gray-light">
                      {currentTestimonial.author.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        
        <div className="mt-12 pt-8 md:mt-14 md:pt-10 lg:mt-16 lg:pt-12">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 lg:gap-12">
            {['CHANEAL', 'MAKOVER', 'LA MODE', 'GLAMOR', 'HEENA', 'ORANGE'].map((brand) => (
              <div key={brand} className="text-lg font-light text-gray-light md:text-xl lg:text-2xl">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}