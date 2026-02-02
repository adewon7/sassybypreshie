import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Adaeze O.",
    location: "Lagos",
    review: "Sassybypreshie transformed my wardrobe! The blazers are absolutely stunning and the fit is perfect. I get compliments everywhere I go.",
    rating: 5,
    avatar: "AO",
  },
  {
    name: "Funke A.",
    location: "Abuja",
    review: "Finally found a brand that understands style AND comfort. The two-piece sets are my go-to for every important meeting.",
    rating: 5,
    avatar: "FA",
  },
  {
    name: "Chiamaka E.",
    location: "Port Harcourt",
    review: "The quality is unmatched! I've been shopping with them for a year now and every piece has held up beautifully.",
    rating: 5,
    avatar: "CE",
  },
  {
    name: "Blessing I.",
    location: "Lagos",
    review: "Customer service is exceptional. They helped me pick the perfect outfit for my sister's wedding. Absolutely sassy!",
    rating: 5,
    avatar: "BI",
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="text-sm font-medium text-primary">Client Love</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Our Queens <span className="text-gradient-gold">Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Hear from the stylish women who rock Sassybypreshie.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="bg-background rounded-2xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in-up relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="w-8 h-8 text-accent/30 absolute top-4 right-4" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                "{review.review}"
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in-up delay-500">
          {[
            { value: "500+", label: "Happy Clients" },
            { value: "1000+", label: "Pieces Sold" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "36+", label: "States Delivered" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
