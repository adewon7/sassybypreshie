import { Truck, Shield, Clock, Heart, Star, CheckCircle } from "lucide-react";

const badges = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Fast shipping across Nigeria",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Premium fabrics & craftsmanship",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "24-hour customer support",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every piece is special",
  },
  {
    icon: Star,
    title: "500+ Happy Clients",
    description: "Trusted by stylish women",
  },
  {
    icon: CheckCircle,
    title: "Secure Shopping",
    description: "Safe & easy ordering",
  },
];

const TrustBadges = () => {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => (
            <div
              key={badge.title}
              className="flex flex-col items-center text-center p-4 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <badge.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-1">
                {badge.title}
              </h3>
              <p className="text-muted-foreground text-xs">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
