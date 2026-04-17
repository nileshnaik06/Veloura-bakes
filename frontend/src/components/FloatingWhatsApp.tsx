import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = `${import.meta.env.VITE_WHATSAPP_API}?text=Hi%20Cocoa%20Patisserie!%20I'd%20like%20to%20place%20an%20order.`;

const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
    aria-label="Order on WhatsApp"
  >
    <MessageCircle className="w-5 h-5" />
    <span className="font-semibold text-sm">Order Now</span>
  </a>
);

export default FloatingWhatsApp;
