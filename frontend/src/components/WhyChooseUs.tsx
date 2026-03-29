import { Leaf, Cake, Truck, ShieldCheck } from "lucide-react";

const points = [
  { icon: Leaf, title: "Fresh Ingredients", desc: "We source premium, natural ingredients daily for the finest taste." },
  { icon: Cake, title: "Custom Cake Orders", desc: "Design your dream cake any shape, flavour, or theme you desire." },
  { icon: Truck, title: "Same-Day Delivery", desc: "Order before noon and enjoy fresh delivery to your doorstep today." },
  { icon: ShieldCheck, title: "Hygienic Preparation", desc: "FSSAI certified kitchen with the highest hygiene standards." },
];

const WhyChooseUs = () => (
  <section className="py-20 bg-secondary">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-medium text-sm uppercase tracking-[0.2em] mb-2">Why Us</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Veloura Bakes</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {points.map((p) => (
          <div key={p.title} className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-5">
              <p.icon className="w-7 h-7" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
