import { MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bakery.jpg";

const WHATSAPP_URL = "https://wa.me/911234567890?text=Hi%20Cocoa%20Patisserie!%20I'd%20like%20to%20place%20an%20order.";

const HeroSection = () => (
  <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroBg} alt="Cocoa Patisserie bakery display" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/50 to-foreground/30" />
    </div>

    {/* Content */}
    <div className="relative container text-center md:text-left max-w-3xl py-32">
      <p className="text-cream/80 font-body text-sm uppercase tracking-[0.25em] mb-4 animate-fade-up">
       Veloura Bakes
      </p>
      <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
        Freshly Baked Happiness, Delivered Daily
      </h1>
      <p className="text-cream/80 text-lg md:text-xl mb-10 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
        Custom cakes & desserts made with love from our oven to your doorstep.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground gap-2 text-base px-8 w-full sm:w-auto">
            <MessageCircle className="w-5 h-5" /> Order on WhatsApp
          </Button>
        </a>
        <a href="#menu">
          <Button size="lg" variant="outline" className="border-cream/40 text-cream hover:bg-cream/10 text-base bg-transparent px-8 w-full sm:w-auto">
            View Menu
          </Button>
        </a>
      </div>
    </div>

    {/* Scroll indicator */}
    <a href="#menu" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/60 animate-bounce">
      <ChevronDown className="w-6 h-6" />
    </a>
  </section>
);

export default HeroSection;
