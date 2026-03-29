import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="py-8 bg-primary text-primary-foreground">
    <div className="container text-center space-y-3 w-full lg:flex lg:justify-between">
      <div className="flex items-center justify-center gap-2 ">
        <img src={logo} alt="Cocoa Patisserie logo" className="h-12 w-14 object-cover" />
        <p className="font-display text-lg font-semibold">Veloura Bakes</p>
      </div>
      <p className="text-primary-foreground/70 text-sm">
        © {new Date().getFullYear()} Cocoa Patisserie. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
