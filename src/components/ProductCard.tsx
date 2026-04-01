import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import type { Product } from "@/data/products";

const ProductCard = ({ product }: { product: Product }) => (
  <Link
    to={`/product/${product.slug}`}
    className="group block"
  >
    <div className="overflow-hidden rounded bg-secondary mb-4 aspect-square">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        width={800}
        height={800}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
      <h3 className="font-heading text-lg font-medium text-foreground group-hover:text-copper transition-colors">
        {product.name}
      </h3>
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${i < Math.round(product.rating) ? "fill-copper text-copper" : "text-border"}`}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
      </div>
      <div className="flex items-center gap-2 pt-1">
        <span className="font-body font-semibold text-foreground">${product.price.toFixed(2)}</span>
        {product.originalPrice && (
          <span className="text-sm text-muted-foreground line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
      </div>
    </div>
  </Link>
);

export default ProductCard;
