import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getPreviewItems } from '@/data/productGallery';

export default function GalleryPreview() {
  const previewItems = getPreviewItems(6);

  return (
    <div className="space-y-6">
      {/* Preview Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {previewItems.map((item) => (
          <Card
            key={item.id}
            className="group overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-3">
                <p className="font-medium text-sm text-center">{item.caption}</p>
                <p className="text-xs text-muted-foreground text-center mt-1">{item.category}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <Button
          asChild
          size="lg"
          className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
        >
          <Link to="/products">
            View Full Gallery <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
