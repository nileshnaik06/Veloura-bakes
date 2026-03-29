import { Star } from "lucide-react";

const reviews = [
  { name: "Priya S.", text: "The chocolate truffle cake was heavenly! Ordered for my daughter's birthday and everyone loved it. Will definitely order again.", rating: 5 },
  { name: "Rahul M.", text: "Best croissants in the city  buttery, flaky, perfection. The delivery was super quick too. Highly recommend Cocoa Patisserie!", rating: 5 },
  { name: "Anita K.", text: "Custom cake for our anniversary was exactly what we wanted. Beautiful design and amazing taste. Thank you so much!", rating: 5 },
  { name: "Vikram D.", text: "Fresh ingredients really make a difference. The cheesecake was creamy and not too sweet  just perfect. Great service!", rating: 4 },
];

const Testimonials = () => (
  <section className="py-20 bg-secondary">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-medium text-sm uppercase tracking-[0.2em] mb-2">Reviews</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Our Customers Say</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="bg-card rounded-lg p-6 border border-border shadow-[var(--shadow-card)]">
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < r.rating ? "text-warm-gold fill-warm-gold" : "text-border"}`} />
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{r.text}"</p>
            <p className="font-display font-semibold text-foreground text-sm">{r.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
