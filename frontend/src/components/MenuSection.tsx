import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

import cakeChocolate from "@/assets/cake-chocolate.jpg";
import cakeRedvelvet from "@/assets/cake-redvelvet.jpg";
import croissants from "@/assets/croissants.jpg";
import macarons from "@/assets/macarons.jpg";
import cheesecake from "@/assets/cheesecake.jpg";
import cinnamonRolls from "@/assets/cinnamon-rolls.jpg";

const WHATSAPP_BASE = import.meta.env.VITE_WHATSAPP_API;

const products = [
  { name: "Chocolate Truffle Cake", price: "₹799", desc: "Rich dark chocolate layered with silky ganache", img: cakeChocolate },
  { name: "Red Velvet Cake", price: "₹899", desc: "Classic red velvet with cream cheese frosting", img: cakeRedvelvet },
  { name: "Butter Croissants", price: "₹149", desc: "Flaky, golden, authentic French-style pastry", img: croissants },
  { name: "French Macarons (Box of 6)", price: "₹549", desc: "Delicate almond meringue in assorted flavours", img: macarons },
  { name: "Berry Cheesecake", price: "₹699", desc: "Creamy vanilla cheesecake with mixed berry compote", img: cheesecake },
  { name: "Cinnamon Rolls", price: "₹249", desc: "Warm cinnamon swirls with cream cheese glaze", img: cinnamonRolls },
];

const MenuSection = () => (
  <section id="menu" className="py-20 bg-background">
    <div className="container">
      <div className="text-center mb-14">
        <p className="text-accent font-medium text-sm uppercase tracking-[0.2em] mb-2">Our Menu</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Treats</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.name} className="group bg-card rounded-lg overflow-hidden border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] transition-shadow duration-300">
            <div className="aspect-square overflow-hidden">
              <img src={p.img} alt={p.name} loading="lazy" width={640} height={640} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-display text-lg font-semibold text-foreground">{p.name}</h3>
                <span className="text-accent font-bold text-lg shrink-0 ml-3">{p.price}</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
              <a
                href={`${WHATSAPP_BASE}?text=Hi!%20I'd%20like%20to%20order%20${encodeURIComponent(p.name)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground gap-1.5 w-full">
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

export default MenuSection;
