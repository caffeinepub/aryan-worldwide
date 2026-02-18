// Single source of truth for Product Gallery items
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'vase-01',
    src: '/assets/generated/gallery-vase-01.dim_1600x1200.png',
    alt: 'Elegant ceramic vase',
    caption: 'Handcrafted Ceramic Vase',
    category: 'Vases & Planters',
  },
  {
    id: 'planter-01',
    src: '/assets/generated/gallery-planter-01.dim_1600x1200.png',
    alt: 'Decorative planter',
    caption: 'Modern Glass Planter',
    category: 'Vases & Planters',
  },
  {
    id: 'wall-decor-01',
    src: '/assets/generated/gallery-wall-decor-01.dim_1600x1200.png',
    alt: 'Decorative wall art',
    caption: 'Artistic Metal Wall Hanging',
    category: 'Wall Décor',
  },
  {
    id: 'wall-decor-02',
    src: '/assets/generated/gallery-wall-decor-02.dim_1600x1200.png',
    alt: 'Decorative mirror',
    caption: 'Ornate Decorative Mirror',
    category: 'Wall Décor',
  },
  {
    id: 'table-accent-01',
    src: '/assets/generated/gallery-table-accent-01.dim_1600x1200.png',
    alt: 'Table centerpiece',
    caption: 'Elegant Table Centerpiece',
    category: 'Table Accents',
  },
  {
    id: 'table-accent-02',
    src: '/assets/generated/gallery-table-accent-02.dim_1600x1200.png',
    alt: 'Decorative bowl',
    caption: 'Handcrafted Decorative Bowl',
    category: 'Table Accents',
  },
  {
    id: 'ornament-01',
    src: '/assets/generated/gallery-ornament-01.dim_1600x1200.png',
    alt: 'Handcrafted ornament',
    caption: 'Artisan Sculpture',
    category: 'Handcrafted Ornaments',
  },
  {
    id: 'ornament-02',
    src: '/assets/generated/gallery-ornament-02.dim_1600x1200.png',
    alt: 'Decorative figurine',
    caption: 'Unique Decorative Figurine',
    category: 'Handcrafted Ornaments',
  },
  {
    id: 'lighting-01',
    src: '/assets/generated/gallery-lighting-01.dim_1600x1200.png',
    alt: 'Decorative lamp',
    caption: 'Designer Table Lamp',
    category: 'Lighting Accents',
  },
  {
    id: 'lighting-02',
    src: '/assets/generated/gallery-lighting-02.dim_1600x1200.png',
    alt: 'Candle lantern',
    caption: 'Vintage Candle Lantern',
    category: 'Lighting Accents',
  },
  {
    id: 'textile-01',
    src: '/assets/generated/gallery-textile-01.dim_1600x1200.png',
    alt: 'Decorative cushion',
    caption: 'Embroidered Cushion Cover',
    category: 'Textile Décor',
  },
  {
    id: 'textile-02',
    src: '/assets/generated/gallery-textile-02.dim_1600x1200.png',
    alt: 'Decorative throw',
    caption: 'Handwoven Decorative Throw',
    category: 'Textile Décor',
  },
  {
    id: 'glitter-decor-01',
    src: '/assets/product-gallery/HAND EMBELLISHED GLITTER-1.jpg',
    alt: 'Hand embellished glitter decorative pieces',
    caption: 'Hand Embellished Glitter Décor',
    category: 'Handcrafted Ornaments',
  },
  {
    id: 'traditional-christmas-01',
    src: '/assets/product-gallery/traditional-1.jpeg',
    alt: 'Traditional Christmas décor collection with red and green ornaments',
    caption: 'Traditional Christmas Collection',
    category: 'Seasonal Décor',
  },
  {
    id: 'gold-rush-christmas-01',
    src: '/assets/product-gallery/gold rush-1.jpeg',
    alt: 'Gold rush themed Christmas décor with golden ornaments and trees',
    caption: 'Gold Rush Christmas Collection',
    category: 'Seasonal Décor',
  },
  {
    id: 'summer-christmas-01',
    src: '/assets/product-gallery/summer-1.jpeg',
    alt: 'Summer silver themed Christmas décor with elegant ornaments',
    caption: 'Silver Elegance Christmas Collection',
    category: 'Seasonal Décor',
  },
  {
    id: 'elegant-christmas-01',
    src: '/assets/product-gallery/elegent-1.jpeg',
    alt: 'Elegant white and silver Christmas décor collection',
    caption: 'Elegant White Christmas Collection',
    category: 'Seasonal Décor',
  },
  {
    id: 'table-runner-01',
    src: '/assets/product-gallery/EMBROIDERED TABLE RUNNERS-1.jpg',
    alt: 'Embroidered table runner with intricate beadwork',
    caption: 'Embroidered Table Runner',
    category: 'Table Accents',
  },
  {
    id: 'beaded-ornaments-01',
    src: '/assets/product-gallery/BEADED CHRISTMAS ORNAMENTS-1.jpg',
    alt: 'Beaded Christmas ornament with red and green beads',
    caption: 'Beaded Christmas Ornaments',
    category: 'Seasonal Décor',
  },
  {
    id: 'embroidered-placemats-01',
    src: '/assets/product-gallery/EMBROIDERED PLACEMATS-1.jpg',
    alt: 'Embroidered placemats with circular beaded design',
    caption: 'Embroidered Placemats',
    category: 'Table Accents',
  },
  {
    id: 'wooden-christmas-01',
    src: '/assets/product-gallery/WOODEN CHRISTMAS DECOR-1.jpg',
    alt: 'Wooden Christmas tree decorations with snow effect',
    caption: 'Wooden Christmas Trees',
    category: 'Seasonal Décor',
  },
];

// Get all unique categories from gallery items
export const galleryCategories = Array.from(new Set(galleryItems.map((item) => item.category)));

// Helper to get a subset for home page preview
export const getPreviewItems = (count: number = 6): GalleryItem[] => {
  return galleryItems.slice(0, count);
};
