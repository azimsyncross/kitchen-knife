import { Link } from "react-router-dom";
import { Shield, Award, DollarSign, Star, ArrowRight, Package, Settings, ShieldCheck, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products, reviews } from "@/data/products";
import heroImage from "@/assets/hero-cookware.jpg";
import catStainless from "@/assets/cat-stainless.jpg";
import catNonstick from "@/assets/cat-nonstick.jpg";
import catBakeware from "@/assets/cat-bakeware.jpg";
import catSets from "@/assets/cat-sets.jpg";
import roastedCarrots from "@/assets/roasted-carrots.png";

const categoryImages = [
  { name: "Stainless Steel", slug: "stainless-steel", image: catStainless },
  { name: "Nonstick", slug: "nonstick", image: catNonstick },
  { name: "Bakeware", slug: "bakeware", image: catBakeware },
  { name: "Cookware Sets", slug: "cookware-sets", image: catSets },
];

const values = [
  { icon: Shield, title: "Lifetime Warranty", desc: "We stand behind every piece we make." },
  { icon: Award, title: "Made in USA", desc: "Crafted with pride in American factories." },
  { icon: DollarSign, title: "Fair Pricing", desc: "Premium quality without the markup." },
];

const Index = () => (
  <main>
    {/* Hero */}
    <section className="relative h-[70vh] md:h-[85vh] flex items-center overflow-hidden">
      <img
        src={heroImage}
        alt="Premium American-made cookware"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      <div className="container relative z-10">
        <div className="max-w-xl animate-fade-in">
          <p className="text-copper font-body text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Handcrafted in the USA
          </p>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6">
            No Gimmicks.<br />Just Great Cookware.
          </h1>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-md">
            Premium 5-ply stainless steel cookware built to last a lifetime. Made in America.
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold px-8 py-6 text-base rounded">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
    {/* The PanVero Difference */}
    <section className="bg-[#fef4dd] py-20 md:py-28 text-center text-[#111111]">
      <div className="container">
        <p className="font-body text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#111111]/70">Our Promise</p>
        <h2 className="font-heading text-3xl md:text-5xl font-extrabold mb-16 text-[#111111]">The PanVero Difference</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 max-w-5xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#fbbc5b] flex items-center justify-center mb-6 shadow-sm border-4 border-transparent hover:border-white transition-all">
              <Package className="w-12 h-12 md:w-14 md:h-14 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-base md:text-lg font-bold text-[#111111]">Simple Packaging</h3>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#fbbc5b] flex items-center justify-center mb-6 shadow-sm border-4 border-transparent hover:border-white transition-all">
              <Settings className="w-12 h-12 md:w-14 md:h-14 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-base md:text-lg font-bold text-[#111111]">Factory Direct Pricing</h3>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#fbbc5b] flex items-center justify-center mb-6 shadow-sm border-4 border-transparent hover:border-white transition-all">
              <ShieldCheck className="w-12 h-12 md:w-14 md:h-14 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-base md:text-lg font-bold text-[#111111]">Limited Lifetime<br />Warranty</h3>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#fbbc5b] flex items-center justify-center mb-6 shadow-sm border-4 border-transparent hover:border-white transition-all">
              <Megaphone className="w-12 h-12 md:w-14 md:h-14 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-base md:text-lg font-bold text-[#111111]">No Gimmicks</h3>
          </div>
        </div>
      </div>
    </section>

    {/* Split Image & Text section */}
    <section className="container py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6 leading-tight">
            The Best Food is Made in the Home
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
            At PanVero, we understand that culinary traditions often start at home. We know that cooking is more enjoyable when you have the right tools. That's where we excel – crafting enduring top-tier stainless steel cookware right here in the Midwest.
          </p>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-10">
            Our products are designed to stand the test of time and are priced fairly, so that American families can enjoy the simple pleasures of cooking.
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-[#111111] text-white hover:bg-black/80 font-body font-bold tracking-[0.2em] uppercase px-8 flex items-center h-12 rounded-sm text-xs">
              Shop Now
            </Button>
          </Link>
        </div>
        <div className="rounded-xl overflow-hidden shadow-sm aspect-square md:aspect-auto">
          <img
            src={roastedCarrots}
            alt="Person holding a pan with roasted carrots"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </section>


    {/* Featured Products */}
    <section className="container py-20 md:py-28">
      <div className="text-center mb-14">
        <p className="text-copper font-body text-sm font-semibold uppercase tracking-[0.2em] mb-3">Must Haves</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Featured Products</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {products.slice(0, 3).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="text-center mt-12">
        <Link to="/shop">
          <Button variant="outline" size="lg" className="font-body px-8 rounded border-foreground text-foreground hover:bg-foreground hover:text-background">
            View All Products <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>

    {/* Categories */}
    <section className="bg-secondary py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="text-copper font-body text-sm font-semibold uppercase tracking-[0.2em] mb-3">Collections</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categoryImages.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="group relative overflow-hidden rounded aspect-[4/3]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                width={800}
                height={600}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/50 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="font-heading text-lg md:text-xl font-bold text-primary-foreground text-center">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Brand Values */}
    <section className="container py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
        {values.map((v) => (
          <div key={v.title} className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary mb-5">
              <v.icon className="h-6 w-6 text-copper" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">{v.title}</h3>
            <p className="text-muted-foreground text-sm">{v.desc}</p>
          </div>
        ))}
      </div>
    </section>


    {/* Reviews */}
    <section className="bg-secondary py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="text-copper font-body text-sm font-semibold uppercase tracking-[0.2em] mb-3">Testimonials</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-card p-8 rounded shadow-soft">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? "fill-copper text-copper" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="text-foreground mb-4 leading-relaxed">"{review.text}"</p>
              <p className="text-sm font-semibold text-muted-foreground">{review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="container py-20 md:py-28 text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
        Ready to Upgrade Your Kitchen?
      </h2>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Join thousands of home cooks who trust PanVero for quality cookware.
      </p>
      <Link to="/shop">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold px-10 py-6 text-base rounded">
          Shop the Collection
        </Button>
      </Link>
    </section>
  </main>
);

export default Index;
