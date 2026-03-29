const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container max-w-3xl text-center">
      <p className="text-accent font-medium text-sm uppercase tracking-[0.2em] mb-2">
        Our Story
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
        About Veloura Bakes
      </h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          <span className="text-xl text-warm-gold font-bold">Veloura Bakes</span> is an artisanal bakery crafted for those
          who appreciate the finer side of indulgence. Born from a passion for
          slow baking and premium ingredients, we bring together traditional
          techniques with modern flavors.
        </p>
        <p>
          Every loaf, pastry, and dessert is made fresh daily using handpicked
          ingredients — no shortcuts, no compromises. Whether it’s a flaky
          croissant with your morning coffee or a custom celebration cake,
          Veloura is where taste meets elegance.
        </p>
        <p className="font-display text-lg text-foreground italic">
          "We don't just bake cakes. We bake memories."
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
