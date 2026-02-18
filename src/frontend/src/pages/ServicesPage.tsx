import { useEffect } from 'react';
import { CheckCircle2, Package, Ship, FileCheck, Palette, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ServicesPage() {
  useEffect(() => {
    document.title = 'Export Services - Aryan Worldwide';
  }, []);

  const services = [
    {
      icon: Package,
      title: 'Custom Packaging',
      description: 'Secure, branded packaging solutions designed to protect your products during international transit while maintaining your brand identity.',
    },
    {
      icon: Ship,
      title: 'Global Logistics',
      description: 'Comprehensive shipping and logistics management with reliable partners, ensuring your orders reach any destination worldwide.',
    },
    {
      icon: FileCheck,
      title: 'Export Compliance',
      description: 'Full documentation support including customs clearance, certificates of origin, and compliance with international trade regulations.',
    },
    {
      icon: Palette,
      title: 'Product Customization',
      description: 'Tailored design modifications, color variations, and branding options to align products with your market requirements.',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Efficient supply chain management with transparent tracking and on-time delivery commitments for all orders.',
    },
    {
      icon: CheckCircle2,
      title: 'Quality Control',
      description: 'Multi-stage inspection processes ensuring every item meets international quality standards before shipment.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Inquiry & Consultation',
      description: 'Share your requirements and we\'ll provide detailed product information, pricing, and samples if needed.',
    },
    {
      step: '02',
      title: 'Quotation & Agreement',
      description: 'Receive a comprehensive quote including product costs, packaging, and shipping. Finalize terms and conditions.',
    },
    {
      step: '03',
      title: 'Production & Quality Check',
      description: 'Your order enters production with regular updates. Each item undergoes thorough quality inspection.',
    },
    {
      step: '04',
      title: 'Packaging & Documentation',
      description: 'Secure packaging with all necessary export documentation, certificates, and customs paperwork prepared.',
    },
    {
      step: '05',
      title: 'Shipping & Tracking',
      description: 'Your order ships via trusted logistics partners with full tracking information provided for transparency.',
    },
    {
      step: '06',
      title: 'Delivery & Support',
      description: 'Successful delivery to your destination with ongoing support for any post-delivery requirements.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-rose-950/20 py-12 md:py-16">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Export Services
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Comprehensive export solutions tailored to your business needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What We Offer</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              End-to-end export services designed to make international trade seamless
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30">
                    <service.icon className="h-5 w-5 text-amber-700 dark:text-amber-400" />
                  </div>
                  <CardTitle className="text-base">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our Export Process</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              A transparent, step-by-step approach to ensure smooth transactions
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {process.map((item, index) => (
              <div key={item.step} className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-600 to-orange-600 text-white font-bold text-sm">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  {index < process.length - 1 && (
                    <div className="h-6 w-0.5 bg-border ml-5 mt-3" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-center mb-10">
              Our Capabilities
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  Lead Times
                </h3>
                <p className="text-sm text-muted-foreground">
                  Standard production lead time of 4-6 weeks for most items, with expedited options available
                  for urgent orders. We maintain transparent communication throughout the production cycle.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  Minimum Orders
                </h3>
                <p className="text-sm text-muted-foreground">
                  Flexible minimum order quantities starting from 100 units per item, with volume discounts
                  available for larger orders. Contact us for specific product MOQs.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  Shipping Options
                </h3>
                <p className="text-sm text-muted-foreground">
                  Multiple shipping methods including sea freight, air freight, and express courier services.
                  We work with trusted logistics partners to ensure safe, timely delivery worldwide.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  Payment Terms
                </h3>
                <p className="text-sm text-muted-foreground">
                  Flexible payment options including T/T, L/C, and other internationally accepted methods.
                  We work with you to establish terms that suit your business requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
