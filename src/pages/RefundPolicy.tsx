const RefundPolicy = () => (
  <main className="container py-16 md:py-24 max-w-3xl mx-auto">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Refund Policy</h1>
    <div className="prose prose-sm text-muted-foreground space-y-6">
      <p className="text-sm">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">30-Day Return Window</h2>
        <p>We offer a 30-day return policy from the date of delivery. To be eligible for a return, the item must be unused, in its original packaging, and in the same condition you received it.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">How to Initiate a Return</h2>
        <p>To start a return, contact us at haaanikaka@outlook.com with your order number and reason for the return. We will provide you with a return shipping address and instructions.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Refund Process</h2>
        <p>Once we receive and inspect your return, we will notify you of the approval or rejection. Approved refunds are processed within 5–10 business days to the original payment method.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Non-Refundable Items</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Items used or showing signs of wear</li>
          <li>Items without original packaging</li>
          <li>Gift cards</li>
          <li>Shipping costs</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Exchanges</h2>
        <p>We do not offer direct exchanges. If you need a different product, please return the original item for a refund and place a new order.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Damaged or Defective Items</h2>
        <p>If you receive a damaged or defective item, contact us within 48 hours of delivery with photos. We will arrange a free replacement or full refund including shipping costs.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Questions?</h2>
        <p>Contact us at haaanikaka@outlook.com or call +1 213-971-2833 for any questions about returns or refunds.</p>
      </section>
    </div>
  </main>
);

export default RefundPolicy;
