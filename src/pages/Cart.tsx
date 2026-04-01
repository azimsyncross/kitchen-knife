import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="container py-20 text-center">
        <ShoppingBag className="h-16 w-16 text-border mx-auto mb-6" />
        <h1 className="font-heading text-2xl font-bold mb-3">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop">
          <Button className="bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold px-8 rounded">
            Start Shopping
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="container py-10 md:py-16">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ArrowLeft className="h-4 w-4" /> Continue Shopping
      </Link>

      <h1 className="font-heading text-3xl font-bold text-foreground mb-10">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 md:gap-6 border-b border-border pb-6">
              <Link to={`/product/${product.slug}`} className="shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={120}
                  height={120}
                  className="w-24 h-24 md:w-28 md:h-28 object-cover rounded bg-secondary"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${product.slug}`} className="font-heading text-lg font-medium text-foreground hover:text-copper transition-colors">
                  {product.name}
                </Link>
                <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
                <p className="font-semibold text-foreground mt-2">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-1 border border-border rounded hover:bg-secondary transition-colors">
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-medium w-6 text-center">{quantity}</span>
                  <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-1 border border-border rounded hover:bg-secondary transition-colors">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => removeItem(product.id)} className="ml-auto p-1 text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-secondary rounded p-8 h-fit">
          <h2 className="font-heading text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">${totalPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="font-semibold">Free</span></div>
            <div className="border-t border-border pt-3 flex justify-between text-base"><span className="font-semibold">Total</span><span className="font-bold">${totalPrice.toFixed(2)}</span></div>
          </div>
          <Link to="/checkout">
            <Button className="w-full bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold py-6 rounded">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Cart;
