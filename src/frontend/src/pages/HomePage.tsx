import { useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Globe, Package, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import GalleryPreview from '@/components/home/GalleryPreview';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Aryan Worldwide - Premium Decorative Items Exporter';
  }, []);

  const features = [
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving markets across continents with reliable international shipping and logistics.',
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'Every item undergoes rigorous quality control to meet international standards.',
    },
    {
      icon: Package,
      title: 'Custom Solutions',
      description: 'Tailored packaging and customization options to match your brand requirements.',
    },
    {
      icon: Truck,
      title: 'Timely Delivery',
      description: 'Efficient supply chain management ensuring on-time delivery worldwide.',
    },
  ];

  const categories = [
    { name: 'Vases & Planters', description: 'Elegant ceramic and glass pieces' },
    { name: 'Wall Décor', description: 'Artistic hangings and mirrors' },
    { name: 'Table Accents', description: 'Centerpieces and decorative bowls' },
    { name: 'Handcrafted Ornaments', description: 'Unique artisan creations' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-rose-950/20">
        <div className="container mx-auto py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                  <span className="text-foreground">Aryan Worldwide</span>
                  <br />
                  <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    Decorative Excellence
                  </span>
                </h1>
                <p className="text-base text-muted-foreground md:text-lg">
                  Your trusted partner in exporting premium decorative items. We bring timeless elegance and
                  craftsmanship to markets worldwide.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700">
                  <Link to="/products">
                    Explore Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Get in Touch</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1600x600.png"
                alt="Premium decorative items"
                className="rounded-xl shadow-2xl max-h-[400px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Why Choose Aryan Worldwide</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              We combine traditional craftsmanship with modern export excellence
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="border-2 hover:border-amber-200 dark:hover:border-amber-900 transition-colors">
                <CardHeader>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30">
                    <feature.icon className="h-5 w-5 text-amber-700 dark:text-amber-400" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our Product Categories</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Discover our curated collection of decorative items
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {categories.map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-base">{category.name}</CardTitle>
                  <CardDescription className="text-sm">{category.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/products">
                View All Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Gallery Preview</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              A glimpse of our premium decorative items collection
            </p>
          </div>
          <GalleryPreview />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Ready to Start Your Export Journey?
            </h2>
            <p className="text-base md:text-lg text-white/90">
              Partner with us for reliable, quality-focused export services. Let's discuss how we can support your business.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Contact Us Today</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
