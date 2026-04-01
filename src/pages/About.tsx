import { Shield, Award, Factory, Heart } from "lucide-react";
import heroImage from "@/assets/hero-cookware.jpg";

const values = [
  { icon: Factory, title: "Made in the USA", desc: "Every piece is crafted in our American factory with locally sourced materials and skilled craftspeople." },
  { icon: Shield, title: "Lifetime Warranty", desc: "We believe in our products so much that every piece comes with a lifetime warranty against defects." },
  { icon: Award, title: "Premium Materials", desc: "5-ply stainless steel construction with aluminum core for superior heat distribution and durability." },
  { icon: Heart, title: "Family Owned", desc: "Founded by a family of passionate home cooks who wanted better cookware at fair prices." },
];

const About = () => (
  <main>
    {/* Hero */}
    <section className="relative h-[50vh] flex items-center overflow-hidden">
      <img src={heroImage} alt="Our story" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="container relative z-10 text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Story</h1>
        <p className="text-primary-foreground/80 text-lg max-w-lg mx-auto">
          Great cookware shouldn't cost a fortune or come from overseas.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="container py-20 md:py-28 max-w-3xl">
      <h2 className="font-heading text-3xl font-bold text-foreground mb-6">No Gimmicks. Just Great Cookware.</h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          American Kitchen was born from a simple idea: make the best cookware possible, right here in America, and sell it at a price that makes sense.
        </p>
        <p>
          We watched as cookware brands added gimmicks, flashy colors, and celebrity endorsements—driving up prices while cutting corners on quality. We decided to go in the opposite direction.
        </p>
        <p>
          Our cookware is crafted from premium 5-ply stainless steel with an aluminum core for perfect heat distribution. Every pan, pot, and baking sheet is built to last a lifetime. No coatings that wear off. No handles that loosen. Just honest, well-made cookware.
        </p>
      </div>
    </section>

    {/* Values */}
    <section className="bg-secondary py-20 md:py-28">
      <div className="container">
        <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-14">What We Stand For</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {values.map((v) => (
            <div key={v.title} className="flex gap-5">
              <div className="shrink-0 w-12 h-12 rounded-full bg-background flex items-center justify-center">
                <v.icon className="h-5 w-5 text-copper" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold mb-1">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default About;
