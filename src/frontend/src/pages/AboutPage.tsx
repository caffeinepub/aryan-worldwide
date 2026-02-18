import { useEffect } from 'react';
import { Award, Users, Globe, Heart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us - Aryan Worldwide';
  }, []);

  const values = [
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'Unwavering commitment to delivering products that exceed international standards.',
    },
    {
      icon: Users,
      title: 'Artisan Partnership',
      description: 'Supporting 350+ skilled artisans and preserving traditional craftsmanship.',
    },
    {
      icon: Globe,
      title: 'Global Vision',
      description: 'Bringing Indian artistry to markets worldwide with reliable export services.',
    },
    {
      icon: Heart,
      title: 'Customer Focus',
      description: 'Building lasting relationships through transparency, reliability, and excellence.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-rose-950/20 py-12 md:py-16">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              About Aryan Worldwide
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Two decades of excellence in exporting premium decorative items to global markets
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-5">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The name <strong className="text-foreground">Aryan</strong> reflects our commitment to nobility and excellence in every aspect of our business. Recognized by the Government of India, we have established ourselves as a trusted name in the export of premium decorative items.
                </p>
                <p>
                  With over <strong className="text-foreground">20 years of experience</strong> in the industry, we have built a reputation for reliability, quality, and innovation. Our journey began with a simple vision: to showcase the finest Indian craftsmanship to the world.
                </p>
                <p>
                  Today, we work with <strong className="text-foreground">350+ skilled artisans</strong> across India, creating a diverse portfolio of decorative items that blend traditional techniques with contemporary design. From elegant vases to intricate wall décor, each piece tells a story of dedication and artistry.
                </p>
                <p>
                  Our commitment extends beyond business—we believe in sustainable practices, fair partnerships with artisans, and delivering products that bring joy and elegance to homes and businesses worldwide.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src="/assets/generated/about-logo.dim_512x512.png"
                alt="Aryan Worldwide Logo"
                className="w-full max-w-md rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our Values</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30">
                    <value.icon className="h-6 w-6 text-amber-700 dark:text-amber-400" />
                  </div>
                  <CardTitle className="text-base">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our Mission</h2>
            <p className="text-base text-muted-foreground md:text-lg leading-relaxed">
              To be the most trusted partner for businesses seeking premium decorative items from India. We strive to deliver exceptional quality, maintain transparent communication, and build lasting relationships with our clients worldwide. Through our work, we aim to preserve traditional craftsmanship while embracing innovation, ensuring that every product we export carries the mark of excellence that defines Aryan Worldwide.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
