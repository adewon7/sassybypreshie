import { Sparkles } from "lucide-react";

const services = [
  {
    title: "Blazers",
    description: "Power dressing for the modern woman. Sharp, sophisticated, and statement-making.",
    icon: "🧥",
  },
  {
    title: "Two-Piece Sets",
    description: "Coordinated perfection. Effortlessly chic ensembles for any occasion.",
    icon: "👗",
  },
  {
    title: "Waistcoats",
    description: "Add structure and style. Perfect layering pieces for a polished look.",
    icon: "🎀",
  },
  {
    title: "Corset Dresses",
    description: "Celebrate your curves. Elegant, flattering silhouettes that turn heads.",
    icon: "✨",
  },
  {
    title: "Palazzo Pants",
    description: "Flowing elegance meets comfort. Wide-leg sophistication for every body.",
    icon: "👖",
  },
  {
    title: "Trendy Casuals",
    description: "From joggers to everyday chic. Comfort without compromising style.",
    icon: "💫",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-muted-foreground">Our Collections</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What We <span className="text-gradient-gold">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From boardroom to brunch, we've got your style covered. Discover pieces 
            that empower and inspire confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              
              {/* Hover Gradient Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
