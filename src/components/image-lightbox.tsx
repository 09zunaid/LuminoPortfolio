"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import type { PortfolioImage } from "@/lib/types";

interface ImageLightboxProps {
  image: PortfolioImage | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ImageLightbox({ image, isOpen, onOpenChange }: ImageLightboxProps) {
  if (!image) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-full p-2 bg-transparent border-none shadow-none">
        <div className="relative aspect-[4/3] w-full">
           <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-contain"
            data-ai-hint={image.hint}
          />
        </div>
        <div className="mt-2 text-center text-sm text-white bg-black/50 rounded-b-lg p-2">
            {image.alt}
        </div>
      </DialogContent>
    </Dialog>
  );
}
