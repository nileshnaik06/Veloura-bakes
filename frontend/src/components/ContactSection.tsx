import { useState } from "react";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast({
        title: "Please fill in your name and phone number.",
        variant: "destructive",
      });
      return;
    }
    const text = `Hi! I'm ${form.name}. Phone: ${form.phone}. ${form.message}`;
    window.open(
      `https://wa.me/911234567890?text=${encodeURIComponent(text)}`,
      "_blank",
    );
    toast({ title: "Redirecting to WhatsApp..." });
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container">
        <div className="text-center mb-14">
          <p className="text-accent font-medium text-sm uppercase tracking-[0.2em] mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-card p-8 rounded-lg border border-border shadow-[var(--shadow-card)]"
          >
            <Input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              maxLength={100}
              required
            />
            <Input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              maxLength={15}
              required
            />
            <Textarea
              placeholder="Your Message (optional)"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              maxLength={500}
              rows={4}
            />
            <Button
              type="submit"
              className="w-full bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Send via WhatsApp
            </Button>
          </form>

          {/* Info + Map */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Phone</p>
                <a
                  href="tel:+911234567890"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +91 12345 67890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Address</p>
                <p className="text-muted-foreground">
                  Raipur, Chhattisgarh
                </p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-border h-64">
              <iframe
                title="Cocoa Patisserie Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118983.74465132298!2d81.5364995620178!3d21.26188544141651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dda23be28229%3A0x163ee1204ff9e240!2sRaipur%2C%20Chhattisgarh!5e0!3m2!1sen!2sin!4v1774763109328!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
