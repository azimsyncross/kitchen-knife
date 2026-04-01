import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Lock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<"info" | "payment" | "success">("info");
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    nameOnCard: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formatted = value;

    if (name === "cardNumber") {
      formatted = value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    } else if (name === "expiry") {
      formatted = value.replace(/\D/g, "").slice(0, 4);
      if (formatted.length > 2) formatted = formatted.slice(0, 2) + "/" + formatted.slice(2);
    } else if (name === "cvc") {
      formatted = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({ ...prev, [name]: formatted }));
  };

  const handleSubmitInfo = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("success");
    clearCart();
  };

  if (items.length === 0 && step !== "success") {
    return (
      <main className="container py-20 text-center">
        <h1 className="font-heading text-2xl font-bold mb-3">Nothing to checkout</h1>
        <p className="text-muted-foreground mb-8">Add items to your cart first.</p>
        <Link to="/shop">
          <Button className="bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold px-8 rounded">
            Shop Now
          </Button>
        </Link>
      </main>
    );
  }

  if (step === "success") {
    return (
      <main className="container py-20 text-center max-w-lg">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="font-heading text-3xl font-bold mb-3">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your purchase.</p>
        <p className="text-muted-foreground text-sm mb-8">Order #AK-{Math.random().toString(36).slice(2, 8).toUpperCase()} has been placed successfully. You'll receive a confirmation email shortly.</p>
        <Link to="/shop">
          <Button className="bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold px-8 rounded">
            Continue Shopping
          </Button>
        </Link>
      </main>
    );
  }

  const inputClass = "w-full px-3 py-2.5 text-sm border border-border rounded bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow";

  return (
    <main className="container py-10 md:py-16 max-w-5xl">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Form */}
        <div className="lg:col-span-3">
          {/* Steps */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => setStep("info")}
              className={`text-sm font-medium pb-1 border-b-2 transition-colors ${step === "info" ? "border-copper text-foreground" : "border-transparent text-muted-foreground"}`}
            >
              1. Information
            </button>
            <span className="text-border">—</span>
            <span
              className={`text-sm font-medium pb-1 border-b-2 transition-colors ${step === "payment" ? "border-copper text-foreground" : "border-transparent text-muted-foreground"}`}
            >
              2. Payment
            </span>
          </div>

          {step === "info" && (
            <form onSubmit={handleSubmitInfo} className="space-y-5">
              <h2 className="font-heading text-xl font-bold mb-2">Contact & Shipping</h2>
              <input name="email" type="email" required placeholder="Email address" value={formData.email} onChange={handleChange} className={inputClass} />
              <div className="grid grid-cols-2 gap-3">
                <input name="firstName" required placeholder="First name" value={formData.firstName} onChange={handleChange} className={inputClass} />
                <input name="lastName" required placeholder="Last name" value={formData.lastName} onChange={handleChange} className={inputClass} />
              </div>
              <input name="address" required placeholder="Street address" value={formData.address} onChange={handleChange} className={inputClass} />
              <div className="grid grid-cols-3 gap-3">
                <input name="city" required placeholder="City" value={formData.city} onChange={handleChange} className={inputClass} />
                <input name="state" required placeholder="State" value={formData.state} onChange={handleChange} className={inputClass} />
                <input name="zip" required placeholder="ZIP code" value={formData.zip} onChange={handleChange} className={inputClass} />
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold py-5 rounded mt-4">
                Continue to Payment
              </Button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={handleSubmitPayment} className="space-y-5">
              <h2 className="font-heading text-xl font-bold mb-2">Payment</h2>

              {/* Stripe-like card form */}
              <div className="border border-border rounded-lg p-5 space-y-4 bg-card">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="h-5 w-5 text-copper" />
                  <span className="text-sm font-semibold">Credit or Debit Card</span>
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="h-6 w-9 rounded bg-[#1a1f71] flex items-center justify-center text-[8px] font-bold text-primary-foreground tracking-tight">VISA</div>
                    <div className="h-6 w-9 rounded bg-foreground flex items-center justify-center">
                      <div className="flex -space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-80" />
                      </div>
                    </div>
                    <div className="h-6 w-9 rounded bg-blue-600 flex items-center justify-center text-[7px] font-bold text-primary-foreground">AMEX</div>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Card number</label>
                  <input name="cardNumber" required placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleChange} className={inputClass} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Expiry</label>
                    <input name="expiry" required placeholder="MM/YY" value={formData.expiry} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">CVC</label>
                    <input name="cvc" required placeholder="123" value={formData.cvc} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Name on card</label>
                  <input name="nameOnCard" required placeholder="Full name" value={formData.nameOnCard} onChange={handleChange} className={inputClass} />
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-3.5 w-3.5" />
                <span>Your payment is secured with 256-bit SSL encryption</span>
              </div>

              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold py-5 rounded">
                Pay ${totalPrice.toFixed(2)}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                This is a demo checkout. No real payment will be processed.
              </p>
            </form>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-2">
          <div className="bg-secondary rounded p-6 sticky top-24">
            <h3 className="font-heading text-lg font-bold mb-5">Order Summary</h3>
            <div className="space-y-4 mb-5">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3">
                  <div className="relative shrink-0">
                    <img src={product.image} alt={product.name} className="w-14 h-14 object-cover rounded bg-background" />
                    <span className="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                      {quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.category}</p>
                  </div>
                  <p className="text-sm font-semibold shrink-0">${(product.price * quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>Free</span></div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-bold"><span>Total</span><span>${totalPrice.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
