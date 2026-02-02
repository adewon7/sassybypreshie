import { Check, Award, Ruler, Palette, Users, Zap } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "We source only the finest fabrics and materials, ensuring each piece looks and feels luxurious.",
  },
  {
    icon: Ruler,
    title: "Perfect Fit",
    description: "Our designs are tailored to celebrate the curves of the modern woman beautifully.",
  },
  {
    icon: Palette,
    title: "Unique Designs",
    description: "Stand out from the crowd with our exclusive, trendy pieces you won't find elsewhere.",
  },
  {
    icon: Users,
    title: "Personal Styling",
    description: "Get personalized recommendations and styling advice for any occasion.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Quick production and delivery so you can rock your new look sooner.",
  },
  {
    icon: Check,
    title: "Satisfaction Guaranteed",
    description: "Your confidence is our priority. Love it or we'll make it right.",
  },
];

const WhyUsSection = () => {
  return (
    <section id="why-us" className="py-20 bg-champagne-gradient">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Fashion That{" "}
              <span className="text-gradient-gold">Empowers</span> You
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              At Sassybypreshie, we believe every woman deserves to feel confident, 
              beautiful, and unstoppable. Our pieces are designed not just to dress you, 
              but to transform how you feel.
            </p>
            
            <div className="space-y-4">
              {["Quality over quantity", "Customer-first approach", "Trend-forward designs"].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="bg-background rounded-xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
