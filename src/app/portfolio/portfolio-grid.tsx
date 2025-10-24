"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { ImageLightbox } from "@/components/image-lightbox";
import type { PortfolioImage } from "@/lib/types";

interface PortfolioGridProps {
  images: PortfolioImage[];
}

export function PortfolioGrid({ images }: PortfolioGridProps) {
  const [selectedImage, setSelectedImage] = useState<PortfolioImage | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = (image: PortfolioImage) => {
    setSelectedImage(image);
    setIsLightboxOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="w-full fade-in"
            style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}
          >
            <Card 
              className="overflow-hidden group cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <CardContent className="p-0 relative aspect-[3/4]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  data-ai-hint={image.hint}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold drop-shadow-md">View Photo</span>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
      <ImageLightbox 
        image={selectedImage}
        isOpen={isLightboxOpen}
        onOpenChange={setIsLightboxOpen}
      />
    </>
  );
}
