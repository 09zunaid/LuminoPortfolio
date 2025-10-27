import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { imageCategories, portfolioImages } from '@/lib/data';
import { ArrowRight, Camera } from 'lucide-react';

export default function Home() {
  const homeHeroImage = portfolioImages.find(img => img.id === 'home-hero');
  const parallaxImage = portfolioImages.find(img => img.id === 'parallax-bg');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-5rem)] w-full flex items-center justify-center text-center text-white">
        {homeHeroImage && (
          <Image
            src={homeHeroImage.src}
            alt={homeHeroImage.alt}
            fill
            className="object-cover"
            priority
            data-ai-hint={homeHeroImage.hint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-6 p-4 fade-in">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-lg">
            Lumino Portfolio
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-neutral-200 drop-shadow-md">
            Capturing life's moments through a creative lens. Explore a world of portraits, landscapes, and untold stories.
          </p>
          <Button asChild size="lg" className="mt-4">
            <Link href="/portfolio">
              View Portfolio <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Gallery</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover a curated collection of our finest work, thoughtfully organized into categories that reflect our passion and expertise.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {imageCategories.map((category, index) => {
              const categoryImage = portfolioImages.find(img => img.category === category.id && img.id.includes('-1'));
              return (
                <Link href="/portfolio" key={category.id}>
                  <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300" style={{animationDelay: `${index * 150}ms`, opacity: 0, animation: 'fadeIn 1s ease-out forwards'}}>
                    <CardContent className="p-0 relative">
                      <div className="aspect-[4/3]">
                        {categoryImage && (
                          <Image
                            src={categoryImage.src}
                            alt={categoryImage.alt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            data-ai-hint={categoryImage.hint}
                          />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parallax Divider */}
      {parallaxImage && (
        <section
          className="h-64 bg-gray-500 parallax"
          style={{ backgroundImage: `url('${parallaxImage.src}')` }}
          aria-hidden="true"
          data-ai-hint={parallaxImage.hint}
        ></section>
      )}

      {/* Call to Action */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Camera className="mx-auto h-12 w-12 text-primary mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to Tell Your Story?</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Whether it's a special event, a professional portrait, or a creative project, we're here to bring your vision to life.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact">Book a Session</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
