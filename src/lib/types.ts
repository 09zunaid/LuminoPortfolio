export interface PortfolioImage {
  id: string;
  src: string;
  alt: string;
  hint: string;
  category: 'portraits' | 'landscape' | 'events' | 'creative' | 'hero' | 'about' | 'blog';
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  image: PortfolioImage;
}

export interface NavItem {
  title: string;
  href: string;
}
