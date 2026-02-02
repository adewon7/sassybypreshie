import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryImages = [
  { src: gallery1, alt: "Burgundy Blazer Collection" },
  { src: gallery2, alt: "Two-Piece Set Elegance" },
  { src: gallery3, alt: "Waistcoat Style" },
  { src: gallery4, alt: "Premium Fabrics" },
  { src: gallery5, alt: "Accessories Collection" },
  { src: gallery6, alt: "Luxury Accessories" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-2 mb-4">
            <Instagram className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-muted-foreground">Our Gallery</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Style <span className="text-gradient-gold">Inspiration</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our collection and find your next favorite piece. Every outfit tells a story of confidence and elegance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl aspect-[3/4] animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-primary-foreground font-medium text-sm">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in-up delay-500">
          <a 
            href="https://instagram.com/sassybypreshie" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button variant="gold" size="xl" className="group">
              <Instagram className="group-hover:scale-110 transition-transform" />
              See More on Instagram
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
