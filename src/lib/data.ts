import type { PortfolioImage, BlogPost, NavItem } from './types';
import portfolioImagesData from './placeholder-images.json';

export const navItems: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Portfolio', href: '/portfolio' },
  { title: 'About', href: '/about' },
  { title: 'Blog', href: '/blog' },
  { title: 'Contact', href: '/contact' },
];

export const imageCategories = [
  { id: 'portraits', name: 'Portraits' },
  { id: 'landscape', name: 'Landscape' },
  { id: 'events', name: 'Events' },
  { id: 'creative', name: 'Creative' },
];

export const portfolioImages: PortfolioImage[] = portfolioImagesData as PortfolioImage[];

export const blogPosts: BlogPost[] = [
  {
    slug: 'mastering-golden-hour',
    title: 'Mastering Golden Hour: A Photographer\'s Guide',
    date: '2024-07-20',
    author: 'Alex Doe',
    excerpt: 'The golden hour offers a magical quality of light that can transform any photo. Learn how to harness its power in your photography.',
    content: `
      <p>The golden hour, that fleeting period shortly after sunrise and before sunset, is a photographer's dream. The light is soft, warm, and dimensional, creating long shadows and a beautiful, golden hue that flatters any subject. In this guide, we'll explore techniques to make the most of this magical time.</p>
      <h3 class="font-bold text-xl my-4">Understanding the Light</h3>
      <p>During the golden hour, the sun is low in the sky, causing its light to travel through more of the Earth's atmosphere. This diffusion process scatters the blue light, leaving the warmer, more golden tones to dominate. The low angle also creates soft, long shadows that can add depth and drama to your images.</p>
      <h3 class="font-bold text-xl my-4">Camera Settings for Success</h3>
      <ul>
        <li><strong>Aperture:</strong> Use a wider aperture (like f/2.8 or f/4) to create a beautiful, soft background blur (bokeh).</li>
        <li><strong>ISO:</strong> Keep your ISO as low as possible to maintain image quality and avoid noise.</li>
        <li><strong>White Balance:</strong> While auto white balance often works well, consider using the 'Shade' or 'Cloudy' preset to enhance the warm tones.</li>
      </ul>
      <p class="mt-4">Experiment with backlighting, silhouettes, and lens flare to create truly stunning and dynamic photographs. The key is to be patient and observe how the light interacts with your subject and environment.</p>
    `,
    image: portfolioImages.find(img => img.id === 'blog-1-img')!,
  },
  {
    slug: 'the-art-of-post-processing',
    title: 'The Art of Post-Processing: From RAW to Wow',
    date: '2024-07-15',
    author: 'Alex Doe',
    excerpt: 'Shooting in RAW is just the first step. Discover how a thoughtful post-processing workflow can elevate your images from good to great.',
    content: `
      <p>Post-processing is where the photographer's vision truly comes to life. It's not about "fixing" a bad photo, but enhancing a good one to its full potential. A solid workflow can save you time and help you achieve a consistent, professional look.</p>
      <h3 class="font-bold text-xl my-4">My 5-Step Workflow</h3>
      <ol>
        <li><strong>1. Culling and Organization:</strong> The first step is to import your photos and select the best ones. Be ruthless! It's better to have a few stellar shots than a hundred mediocre ones.</li>
        <li><strong>2. Basic Adjustments:</strong> Start with global adjustments in your editing software (like Adobe Lightroom). Correct exposure, contrast, highlights, shadows, and white balance.</li>
        <li><strong>3. Color Grading:</strong> This is where you infuse your photo with a specific mood or style. Play with hue, saturation, and luminance to create a cohesive color palette.</li>
        <li><strong>4. Local Adjustments:</strong> Use tools like brushes and gradients to selectively edit parts of your image. This could be brightening a subject's face or darkening the sky for more drama.</li>
        <li><strong>5. Sharpening and Export:</strong> The final step is to apply appropriate sharpening for the intended output (web or print) and export your masterpiece.</li>
      </ol>
      <p class="mt-4">Remember, the goal of editing is to enhance, not to deceive. Stay true to the scene you captured and let your creative voice shine through.</p>
    `,
    image: portfolioImages.find(img => img.id === 'blog-2-img')!,
  },
  {
    slug: 'finding-inspiration-everywhere',
    title: 'Finding Inspiration in the Everyday',
    date: '2024-07-10',
    author: 'Alex Doe',
    excerpt: 'Creative blocks happen to everyone. Here are a few tips to help you find inspiration for your photography, even when you feel stuck.',
    content: `
      <p>It's easy to feel uninspired, especially when you feel like you've photographed everything in your local area. However, inspiration isn't something you wait for; it's something you cultivate. By changing your perspective and trying new things, you can find beauty and stories in the most unexpected places.</p>
      <h3 class="font-bold text-xl my-4">Tips for Cultivating Inspiration</h3>
      <ul>
        <li><strong>Change Your Lens:</strong> If you usually shoot with a wide-angle lens, try a telephoto or a macro lens for a day. Limiting your gear can force you to see the world differently.</li>
        <li><strong>Explore at a Different Time:</strong> Visit a familiar location at sunrise, midday, or in the middle of the night. The change in light and atmosphere can reveal entirely new photo opportunities.</li>
        <li><strong>Study Other Art Forms:</strong> Look at paintings, watch films, and listen to music. Inspiration is cross-disciplinary. Pay attention to composition, color theory, and storytelling in other mediums.</li>
        <li><strong>Give Yourself a Project:</strong> Create a small, manageable photography project. For example, "photograph the color red for a week" or "create a series of abstract photos of water."</li>
      </ul>
      <p class="mt-4">The world is full of visual stories waiting to be told. The more you practice the act of looking, the more inspiration you'll find in your daily life.</p>
    `,
    image: portfolioImages.find(img => img.id === 'blog-3-img')!,
  },
];
