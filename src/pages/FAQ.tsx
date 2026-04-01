import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const sections = [
  {
    title: "Shipping",
    items: [
      { q: "How long does shipping take?", a: "Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available at checkout." },
      { q: "Do you ship internationally?", a: "Currently we ship within the United States. International shipping is coming soon." },
      { q: "Is shipping free?", a: "Yes! We offer free standard shipping on all orders." },
    ],
  },
  {
    title: "Returns & Exchanges",
    items: [
      { q: "What is your return policy?", a: "We offer a 30-day return policy. Items must be unused and in original packaging." },
      { q: "How do I start a return?", a: "Contact our support team with your order number and we'll provide a prepaid shipping label." },
    ],
  },
  {
    title: "Warranty",
    items: [
      { q: "What does the lifetime warranty cover?", a: "Our lifetime warranty covers defects in materials and workmanship under normal household use." },
      { q: "How do I make a warranty claim?", a: "Email us with photos of the issue and your proof of purchase. We'll send a replacement at no cost." },
    ],
  },
  {
    title: "Product Care",
    items: [
      { q: "Are your products dishwasher safe?", a: "Yes, all our stainless steel cookware is dishwasher safe. For best results, hand washing is recommended." },
      { q: "Can I use metal utensils?", a: "Absolutely! Our stainless steel cookware is metal-utensil safe. Avoid metal on nonstick surfaces." },
    ],
  },
];

const FAQ = () => (
  <main className="container py-10 md:py-16 max-w-3xl">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">Help Center</h1>
    <p className="text-muted-foreground mb-12">Find answers to common questions about shipping, returns, and product care.</p>

    {sections.map((section) => (
      <div key={section.title} className="mb-10">
        <h2 className="font-heading text-xl font-bold text-foreground mb-4">{section.title}</h2>
        <Accordion type="single" collapsible>
          {section.items.map((item, i) => (
            <AccordionItem key={i} value={`${section.title}-${i}`}>
              <AccordionTrigger className="text-left font-body text-sm font-medium">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    ))}
  </main>
);

export default FAQ;
