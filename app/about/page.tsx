import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
          alt="About LUXE"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-3xl px-4">
            <h1 className="text-4xl lg:text-6xl font-semibold mb-6 text-balance">
              Crafting Timeless Style Since 2015
            </h1>
            <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto">
              We believe that exceptional fashion should be accessible to everyone. 
              Our mission is to create pieces that transcend trends and last a lifetime.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-semibold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  LUXE was born from a simple belief: everyone deserves access to 
                  high-quality, beautifully designed clothing that makes them feel 
                  confident and authentic.
                </p>
                <p>
                  Founded in New York City in 2015, we started as a small boutique 
                  with a curated selection of timeless pieces. Today, we have grown 
                  into a global brand, but our commitment to quality, sustainability, 
                  and exceptional customer service remains unchanged.
                </p>
                <p>
                  We work directly with skilled artisans and ethical manufacturers 
                  to create pieces that not only look beautiful but are made to last. 
                  Every garment tells a story of craftsmanship and care.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80"
                alt="Fashion studio"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do, from design to delivery
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Quality First',
                description: 'We use only the finest materials and work with skilled craftspeople to ensure every piece meets our high standards.',
              },
              {
                title: 'Sustainable Practices',
                description: 'From eco-friendly materials to ethical manufacturing, sustainability is woven into everything we do.',
              },
              {
                title: 'Timeless Design',
                description: 'We create pieces that transcend trends, designed to be loved and worn for years to come.',
              },
              {
                title: 'Customer Focus',
                description: 'Your satisfaction is our priority. We are here to help you find the perfect pieces for your wardrobe.',
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-6">
                <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind LUXE
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Sarah Chen', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
              { name: 'Michael Park', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
              { name: 'Emma Wilson', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80' },
              { name: 'James Lee', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative aspect-square rounded-full overflow-hidden w-40 h-40 mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '50K+', label: 'Happy Customers' },
              { number: '10+', label: 'Years of Excellence' },
              { number: '1000+', label: 'Products' },
              { number: '30+', label: 'Countries Shipped' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-5xl font-semibold mb-2">{stat.number}</div>
                <div className="text-sm text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-4">
            Join the LUXE Family
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Discover our collections and experience the LUXE difference for yourself.
          </p>
          <Button asChild size="lg" className="group">
            <Link href="/shop">
              Start Shopping
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
