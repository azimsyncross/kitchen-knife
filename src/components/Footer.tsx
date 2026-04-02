import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ShieldCheck, CreditCard, Lock, Send, Loader2, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsLoading(true);
    
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Successfully subscribed!", { description: `We'll send updates to ${email}` });
    setEmail("");
    setIsLoading(false);
  };

  return (
  <footer className="bg-primary text-primary-foreground">
    {/* Newsletter */}
    <div className="border-b border-primary-foreground/10">
      <div className="container py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-heading text-xl font-bold mb-1">Join the PanVero Family</h3>
          <p className="text-sm opacity-70">Get exclusive deals, recipes & new product alerts. No spam, ever.</p>
        </div>
        <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 w-full md:w-72"
            disabled={isLoading}
          />
          <Button type="submit" size="default" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-copper-light rounded flex-shrink-0">
            {isLoading ? (
              <>Subscribing <Loader2 className="ml-2 h-4 w-4 animate-spin" /></>
            ) : (
              <>Subscribe <Send className="ml-2 h-4 w-4" /></>
            )}
          </Button>
        </form>
      </div>
    </div>
    <div className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-1">
          <h3 className="font-heading text-xl font-bold mb-4">
            PAN<span className="text-copper">VERO</span>
          </h3>
          <p className="text-sm opacity-70 leading-relaxed">
            Premium cookware made in the USA. No gimmicks, just great cookware built to last a lifetime.
          </p>
        </div>
        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-4">Shop</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><Link to="/shop?category=stainless-steel" className="hover:opacity-100 transition-opacity">Stainless Steel</Link></li>
            <li><Link to="/shop?category=nonstick" className="hover:opacity-100 transition-opacity">Nonstick</Link></li>
            <li><Link to="/shop?category=bakeware" className="hover:opacity-100 transition-opacity">Bakeware</Link></li>
            <li><Link to="/shop?category=cookware-sets" className="hover:opacity-100 transition-opacity">Cookware Sets</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-4">Support</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><Link to="/faq" className="hover:opacity-100 transition-opacity">FAQ</Link></li>
            <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:opacity-100 transition-opacity">Shipping</Link></li>
            <li><Link to="/returns-warranty" className="hover:opacity-100 transition-opacity">Returns & Warranty</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm opacity-70">
            <li className="flex items-start gap-2">
              <User className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>Centa Roopa</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <a href="mailto:haaanikaka@outlook.com" className="hover:opacity-100 transition-opacity">haaanikaka@outlook.com</a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <a href="tel:+12139712833" className="hover:opacity-100 transition-opacity">+1 213-971-2833</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>West St Blue 503 Road, River, WI 53518, USA</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-4">Secured Payment</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm opacity-70">
              <ShieldCheck className="h-4 w-4 text-copper" />
              <span>SSL Encrypted</span>
            </div>
            <div className="flex items-center gap-2 text-sm opacity-70">
              <Lock className="h-4 w-4 text-copper" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2 text-sm opacity-70">
              <CreditCard className="h-4 w-4 text-copper" />
              <span>Visa / Mastercard / Amex</span>
            </div>
            <div className="flex gap-2 mt-3">
              <div className="bg-primary-foreground/10 rounded px-2 py-1 text-xs font-semibold">VISA</div>
              <div className="bg-primary-foreground/10 rounded px-2 py-1 text-xs font-semibold">MC</div>
              <div className="bg-primary-foreground/10 rounded px-2 py-1 text-xs font-semibold">AMEX</div>
              <div className="bg-primary-foreground/10 rounded px-2 py-1 text-xs font-semibold">STRIPE</div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-50">
        <p>© {new Date().getFullYear()} PanVero. All rights reserved.</p>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
          <Link to="/terms-of-service" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
          <Link to="/refund-policy" className="hover:opacity-100 transition-opacity">Refund Policy</Link>
          <Link to="/cookies-policy" className="hover:opacity-100 transition-opacity">Cookies Policy</Link>
        </div>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
