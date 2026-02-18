import { useEffect } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import InquiryForm from '../components/contact/InquiryForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us - Aryan Worldwide';
  }, []);

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: ['info@aryanworldwide.in'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['91 11 41015023'],
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['530, Bandh Road, Deoli, Near Khanpur , New Delhi 110062'],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 2:00 PM'],
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-rose-950/20 py-12 md:py-16">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Get in Touch
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              We're here to answer your questions and discuss how we can support your business
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold tracking-tight">Contact Information</h2>
                <p className="text-base text-muted-foreground">
                  Reach out to us through any of the following channels. We typically respond within 24 hours.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {contactInfo.map((info) => (
                  <Card key={info.title}>
                    <CardHeader>
                      <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30">
                        <info.icon className="h-5 w-5 text-amber-700 dark:text-amber-400" />
                      </div>
                      <CardTitle className="text-base">{info.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {info.details.map((detail, index) => (
                        <CardDescription key={index} className="text-sm">
                          {detail}
                        </CardDescription>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Inquiry Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <InquiryForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
