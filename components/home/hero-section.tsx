'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const heroSlides = [
  {
    id: 1,
    title: 'Spring Collection 2026',
    subtitle: 'Discover the Season',
    description: 'Embrace the warmth with our latest arrivals. Light fabrics, bold colors, and timeless designs.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80',
    cta: 'Shop Now',
    href: '/shop?collection=spring',
  },
  {
    id: 2,
    title: 'Minimalist Essentials',
    subtitle: 'Less is More',
    description: 'Curated basics that form the foundation of any wardrobe. Quality that speaks for itself.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80',
    cta: 'Explore',
    href: '/shop?category=women',
  },
  {
    id: 3,
    title: "Men's New Arrivals",
    subtitle: 'Redefine Your Style',
    description: 'From casual weekends to professional settings. Discover pieces that adapt to your lifestyle.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',
    cta: 'Shop Men',
    href: '/shop?category=men',
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative h-[70vh] lg:h-[85vh] overflow-hidden">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-700',
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          )}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className={cn(
                'object-cover transition-transform duration-[6000ms] ease-out',
                index === currentSlide ? 'scale-105' : 'scale-100'
              )}
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full container mx-auto px-4">
            <div className="flex items-center h-full max-w-2xl">
              <div className="text-white">
                <p
                  className={cn(
                    'text-sm lg:text-base uppercase tracking-[0.3em] mb-4 opacity-0',
                    index === currentSlide && 'animate-fade-in'
                  )}
                  style={{ animationDelay: '0.2s' }}
                >
                  {slide.subtitle}
                </p>
                <h1
                  className={cn(
                    'text-4xl md:text-5xl lg:text-7xl font-semibold leading-tight mb-6 opacity-0 text-balance',
                    index === currentSlide && 'animate-fade-in'
                  )}
                  style={{ animationDelay: '0.4s' }}
                >
                  {slide.title}
                </h1>
                <p
                  className={cn(
                    'text-base lg:text-lg text-white/80 mb-8 max-w-md opacity-0',
                    index === currentSlide && 'animate-fade-in'
                  )}
                  style={{ animationDelay: '0.6s' }}
                >
                  {slide.description}
                </p>
                <div
                  className={cn(
                    'opacity-0',
                    index === currentSlide && 'animate-fade-in'
                  )}
                  style={{ animationDelay: '0.8s' }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-black hover:bg-white/90 rounded-none px-8 group"
                  >
                    <Link href={slide.href}>
                      {slide.cta}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              index === currentSlide
                ? 'w-8 bg-white'
                : 'w-2 bg-white/50 hover:bg-white/70'
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
