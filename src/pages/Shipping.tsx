const Shipping = () => (
  <main className="container py-16 md:py-24 max-w-3xl mx-auto">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Shipping Information</h1>
    <div className="prose prose-sm text-muted-foreground space-y-6">
      <Section title="Delivery Times">
        <p>We process all orders within 1-2 business days. Delivery times vary based on your location and the shipping method selected at checkout. Standard shipping typically takes 3-5 business days for domestic orders.</p>
      </Section>
      
      <Section title="Shipping Rates">
        <p>Shipping rates are calculated at checkout based on the weight and dimensions of your order, as well as the destination. We offer free standard shipping on orders over $150 within the contiguous United States.</p>
      </Section>
      
      <Section title="International Shipping">
        <p>Currently, we ship exclusively within the United States. We are working on expanding our reach to bring PanVero cookware to international customers soon.</p>
      </Section>

      <Section title="Order Tracking">
        <p>Once your order has shipped, you will receive a confirmation email containing your tracking number and a link to trace the status of your delivery.</p>
      </Section>

      <Section title="Lost or Stolen Packages">
        <p>If your tracking information indicates that your package was delivered but you cannot locate it, please contact the carrier directly. If you need further assistance, reach out to our support team at haaanikaka@outlook.com.</p>
      </Section>
    </div>
  </main>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="font-heading text-xl font-bold text-foreground">{title}</h2>
    {children}
  </section>
);

export default Shipping;
