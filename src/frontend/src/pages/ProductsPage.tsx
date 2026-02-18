import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ProductGallery from '@/components/products/ProductGallery';

export default function ProductsPage() {
  useEffect(() => {
    document.title = 'Products - Aryan Worldwide';
  }, []);

  const categories = [
    {
      name: 'Vases & Planters',
      description: 'Elegant ceramic and glass pieces for flowers and plants',
      items: ['Ceramic Vases', 'Glass Planters', 'Decorative Pots', 'Floor Vases'],
      badge: 'Popular',
    },
    {
      name: 'Wall Décor',
      description: 'Artistic hangings, mirrors, and wall-mounted pieces',
      items: ['Decorative Mirrors', 'Wall Hangings', 'Metal Art', 'Canvas Prints'],
      badge: 'Trending',
    },
    {
      name: 'Table Accents',
      description: 'Centerpieces, bowls, and decorative table items',
      items: ['Centerpieces', 'Decorative Bowls', 'Candle Holders', 'Trays'],
      badge: 'New',
    },
    {
      name: 'Handcrafted Ornaments',
      description: 'Unique artisan creations and decorative objects',
      items: ['Sculptures', 'Figurines', 'Artisan Crafts', 'Seasonal Décor'],
      badge: 'Exclusive',
    },
    {
      name: 'Lighting Accents',
      description: 'Decorative lamps and lighting fixtures',
      items: ['Table Lamps', 'Floor Lamps', 'Pendant Lights', 'Candle Lanterns'],
      badge: 'Featured',
    },
    {
      name: 'Textile Décor',
      description: 'Cushions, throws, and decorative fabrics',
      items: ['Cushion Covers', 'Throws', 'Table Runners', 'Tapestries'],
      badge: 'Bestseller',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-rose-950/20 py-12 md:py-16">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Our Product Catalog
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Explore our curated collection of premium decorative items, crafted for global markets
            </p>
          </div>
        </div>
      </section>

      {/* Category Visual */}
      <section className="py-10 bg-background">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <img
              src="/assets/generated/category-icons-set.dim_1024x1024.png"
              alt="Product categories"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Product Categories</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Each category features carefully selected items that meet international quality standards
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    <Badge variant="secondary" className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 text-amber-800 dark:text-amber-200">
                      {category.badge}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm">{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center text-sm text-muted-foreground">
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-amber-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Gallery Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Product Gallery</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Browse our collection of premium decorative items. Click any image to view in detail.
            </p>
          </div>
          <ProductGallery />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-center mb-10">
              Product Features
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Quality Materials</h3>
                <p className="text-sm text-muted-foreground">
                  We source only the finest materials including premium ceramics, quality glass, sustainable
                  wood, and durable metals to ensure longevity and aesthetic appeal.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Customization Options</h3>
                <p className="text-sm text-muted-foreground">
                  Many of our products can be customized to match your brand requirements, including colors,
                  finishes, and packaging solutions.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Bulk Orders</h3>
                <p className="text-sm text-muted-foreground">
                  We specialize in large-scale export orders with competitive pricing and flexible minimum order
                  quantities to suit your business needs.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Quality Assurance</h3>
                <p className="text-sm text-muted-foreground">
                  Every item undergoes rigorous quality control checks before shipping to ensure it meets
                  international standards and your expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
