import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const COOKIE_CONSENT_KEY = "panvero_cookie_consent";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] p-4 md:p-6 animate-fade-in">
      <div className="max-w-2xl mx-auto bg-card border border-border rounded-lg shadow-lg p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Cookie className="h-6 w-6 text-copper flex-shrink-0 mt-0.5 sm:mt-0" />
        <div className="flex-1 text-sm text-muted-foreground">
          We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.{" "}
          <Link to="/cookies-policy" className="text-copper underline hover:text-copper-light transition-colors">
            Learn more
          </Link>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button onClick={decline} variant="outline" size="sm" className="text-xs rounded">
            Decline
          </Button>
          <Button onClick={accept} size="sm" className="bg-accent text-accent-foreground hover:bg-copper-light text-xs rounded">
            Accept All
          </Button>
        </div>
        <button onClick={decline} className="absolute top-2 right-2 sm:static p-1 text-muted-foreground hover:text-foreground transition-colors">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
