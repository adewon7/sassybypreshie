import { Button } from "@/components/ui/button";
import { Instagram, Phone, MapPin, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-hero-gradient relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-accent blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Ready to{" "}
            <span className="text-gradient-gold italic">Slay?</span>
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Don't just dress up — show up! Let Sassybypreshie be your go-to for 
            unforgettable style. DM us on Instagram or give us a call today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="https://instagram.com/sassybypreshie" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="gold" size="xl" className="group w-full sm:w-auto">
                <Instagram className="group-hover:scale-110 transition-transform" />
                Shop on Instagram
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="tel:09054414668">
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                <Phone />
                09054414668
              </Button>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Lagos, Nigeria</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-primary-foreground/50" />
            <div className="flex items-center gap-2">
              <span>Nationwide Delivery Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
