import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-heading text-xl font-bold mb-4">
            AMERICAN<span className="text-copper">KITCHEN</span>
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
            <li><Link to="/faq" className="hover:opacity-100 transition-opacity">Shipping</Link></li>
            <li><Link to="/faq" className="hover:opacity-100 transition-opacity">Returns</Link></li>
            <li><Link to="/faq" className="hover:opacity-100 transition-opacity">Warranty</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-4">Company</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">Our Story</Link></li>
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">Quality</Link></li>
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-sm opacity-50 text-center">
        © {new Date().getFullYear()} American Kitchen. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
