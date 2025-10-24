import Image from 'next/image';
import { portfolioImages } from '@/lib/data';
import { Camera, Heart, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  const aboutImage = portfolioImages.find(img => img.id === 'about-portrait');

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">About Me</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          The artist behind the lens.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center fade-in" style={{ animationDelay: '200ms', opacity: 0 }}>
        <div className="md:col-span-2">
          {aboutImage && (
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={aboutImage.src}
                alt={aboutImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
                data-ai-hint={aboutImage.hint}
              />
            </div>
          )}
        </div>
        <div className="md:col-span-3 space-y-8">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Camera className="h-8 w-8 text-primary" />
              My Story
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              I'm a passionate photographer with a love for capturing the fleeting moments that tell a larger story. My journey began with a simple film camera, and has since evolved into a full-fledged passion for visual storytelling across various mediums. I believe that a great photograph is one that evokes emotion and preserves a memory for a lifetime.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Heart className="h-8 w-8 text-primary" />
              Photography Style
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              My style is clean, modern, and authentic. I strive to create images that are both timeless and contemporary, focusing on natural light and genuine expressions. Whether it's a portrait, a landscape, or a candid event shot, my goal is to capture the true essence of the subject in a beautiful and artistic way.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Lightbulb className="h-8 w-8 text-primary" />
              Inspiration
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              I find inspiration in the quiet moments of daily life, the grandeur of nature, and the unique stories of the people I meet. I'm constantly exploring new techniques and perspectives to keep my work fresh and exciting. My greatest inspiration, however, comes from the trust my clients place in me to capture their most important memories.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
