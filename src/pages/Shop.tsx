import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200+", min: 200, max: Infinity },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const [priceRange, setPriceRange] = useState(0);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catMatch =
        activeCategory === "all" ||
        p.category.toLowerCase().replace(/\s+/g, "-") === activeCategory;
      const priceMatch =
        p.price >= priceRanges[priceRange].min &&
        p.price < priceRanges[priceRange].max;
      const searchMatch =
        !search || p.name.toLowerCase().includes(search.toLowerCase());
      return catMatch && priceMatch && searchMatch;
    });
  }, [activeCategory, priceRange, search]);

  return (
    <main className="container py-10 md:py-16">
      <div className="mb-10">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Shop Cookware</h1>
        <p className="text-muted-foreground">Premium cookware, made in the USA.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="md:w-56 shrink-0 space-y-8">
          <div>
            <h3 className="font-body text-sm font-semibold uppercase tracking-wider mb-3">Search</h3>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div>
            <h3 className="font-body text-sm font-semibold uppercase tracking-wider mb-3">Category</h3>
            <div className="space-y-1">
              <button
                onClick={() => setSearchParams({})}
                className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                  activeCategory === "all" ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                All Products
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => setSearchParams({ category: c.slug })}
                  className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    activeCategory === c.slug ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-body text-sm font-semibold uppercase tracking-wider mb-3">Price</h3>
            <div className="space-y-1">
              {priceRanges.map((r, i) => (
                <button
                  key={r.label}
                  onClick={() => setPriceRange(i)}
                  className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    priceRange === i ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground text-center py-20">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Shop;
