import { MessageCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import cakeChocolate from "@/assets/cake-chocolate.jpg";
import cakeRedvelvet from "@/assets/cake-redvelvet.jpg";
import cheesecake from "@/assets/cheesecake.jpg";

const WHATSAPP_BASE = import.meta.env.VITE_WHATSAPP_API;

const items = [
  {
    name: "Chocolate Truffle Cake",
    price: "₹799",
    img: cakeChocolate,
    badge: "Most Loved",
  },
  {
    name: "Red Velvet Cake",
    price: "₹899",
    img: cakeRedvelvet,
    badge: "Best Seller",
  },
  {
    name: "Berry Cheesecake",
    price: "₹699",
    img: cheesecake,
    badge: "Limited Time",
  },
];

const BestSellers = () => (
  <section id="bestsellers" className="py-20 bg-background">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-medium text-sm uppercase tracking-[0.2em] mb-2">
          Customer Favourites
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Our Best Sellers
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item) => (
          <div
            key={item.name}
            className="relative bg-card rounded-lg overflow-hidden border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] transition-shadow duration-300"
          >
            <span className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3" /> {item.badge}
            </span>
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                loading="lazy"
                width={640}
                height={640}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                {item.name}
              </h3>
              <p className="text-accent font-bold text-xl mb-4">{item.price}</p>
              <a
                href={`${WHATSAPP_BASE}?text=Hi!%20I'd%20like%20to%20order%20${encodeURIComponent(item.name)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground gap-1.5 w-full">
                  <MessageCircle className="w-4 h-4" /> Order Now
                </Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BestSellers;
