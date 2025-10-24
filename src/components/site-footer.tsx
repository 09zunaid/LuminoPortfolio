import { Camera, Instagram, Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const PinterestIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12.62 1.39a1.002 1.002 0 0 0-.62.38c-.33.44-.311.96-1.121 2.37-1.353 2.36-1.34 5.37.23 6.94.75.75 1.83.65 2.82.02 1-.61 1.28-1.78.92-3.17-.4-1.52-1.46-3.8-1.5-3.83-.02-.02-.2-.04-.38.08-.2.13-.18.3.11.69.28.38 1.03 1.8 1.03 2.5 0 .91-.42 1.14-1.25 1.14-.85 0-1.88-.8-1.88-2.62 0-2.3 1.2-3.9 3.1-3.9 1.5 0 2.5.83 2.5 2.16 0 .9-.3 1.95-1.02 2.72-.75.8-1.88.98-2.58.58-.1-.06-.17-.18-.12-.32.05-.14.28-.6.38-.88.23-.61.6-1.32.6-1.92 0-1-.38-1.62-1.25-1.62-.97 0-1.62.97-1.62 2.14 0 .5.1.8.2.98l-.4 1.7c-.38 1.62-.02 3.48 1.12 4.48 1.3 1.12 3.18 1.02 4.62-.48 1.25-1.32 1.6-3.4 1.17-5.5-.3-1.42-.9-3.26-1.05-3.8-.13-.48-.02-1 .3-1.68.32-.7.62-1.38.62-2.3 0-1.52-.8-2.7-2.38-2.7a2.95 2.95 0 0 0-2.8 2.05z" />
  </svg>
);


const socialLinks = [
  { name: "Instagram", href: "#", icon: Instagram },
  { name: "Pinterest", href: "#", icon: PinterestIcon },
  { name: "Behance", href: "#", icon: Briefcase },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Camera className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">Lumino Portfolio</span>
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <Button key={social.name} variant="ghost" size="icon" asChild>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.name}</span>
                </a>
              </Button>
            ))}
          </div>
        </div>
        <div className="mt-6 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Lumino Portfolio. All Rights Reserved.</p>
          <p className="mt-2">
            <Link href="/upload" className="hover:text-primary transition-colors">AI Assistant</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
