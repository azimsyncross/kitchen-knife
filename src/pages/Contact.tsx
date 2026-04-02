import { Mail, Phone, MapPin, Clock, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

const info = {
  name: "Centa Roopa",
  email: "haaanikaka@outlook.com",
  phone: "+1 2139712833",
  address: "West St Blue 503 Road, River, WI 53518, United States of America",
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="container py-16 md:py-24">
      <div className="text-center mb-14">
        <p className="text-copper font-body text-sm font-semibold uppercase tracking-[0.2em] mb-3">Get in Touch</p>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground">Contact Us</h1>
        <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
          Have a question about our cookware? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-secondary rounded-lg p-8 space-y-6">
            <h2 className="font-heading text-xl font-bold text-foreground">Contact Information</h2>
            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <User className="h-4 w-4 text-copper" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Contact Person</p>
                  <p className="text-sm text-muted-foreground">{info.name}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Mail className="h-4 w-4 text-copper" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <a href={`mailto:${info.email}`} className="text-sm text-muted-foreground hover:text-copper transition-colors">
                    {info.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone className="h-4 w-4 text-copper" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Phone</p>
                  <a href={`tel:${info.phone}`} className="text-sm text-muted-foreground hover:text-copper transition-colors">
                    {info.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-copper" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Address</p>
                  <p className="text-sm text-muted-foreground">{info.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-copper" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Business Hours</p>
                  <p className="text-sm text-muted-foreground">Mon – Fri: 9AM – 6PM EST</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Name</label>
                <Input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Subject</label>
              <Input
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Message</label>
              <Textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us more..."
              />
            </div>
            <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-copper-light font-body font-semibold px-8 rounded">
              Send Message <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;
