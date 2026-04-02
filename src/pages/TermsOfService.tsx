const TermsOfService = () => (
  <main className="container py-16 md:py-24 max-w-3xl mx-auto">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
    <div className="prose prose-sm text-muted-foreground space-y-6">
      <p className="text-sm">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
        <p>By accessing and using the PanVero website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">2. Products & Pricing</h2>
        <p>All product descriptions and pricing are subject to change without notice. We reserve the right to limit quantities and refuse any order. Prices are listed in USD and do not include applicable taxes or shipping unless stated otherwise.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">3. Orders & Payment</h2>
        <p>By placing an order, you represent that you are authorized to use the payment method provided. We reserve the right to cancel or refuse any order for any reason, including suspected fraud.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">4. Shipping & Delivery</h2>
        <p>Shipping times are estimates and are not guaranteed. PanVero is not responsible for delays caused by carriers or customs. Risk of loss passes to the buyer upon delivery to the carrier.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">5. Returns & Refunds</h2>
        <p>We accept returns within 30 days of delivery for unused products in original packaging. Refunds will be issued to the original payment method within 5–10 business days of receiving the returned item. Shipping costs are non-refundable.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">6. Warranty</h2>
        <p>PanVero cookware is backed by a lifetime warranty against defects in materials and workmanship under normal household use. This warranty does not cover damage from misuse, neglect, or commercial use.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">7. Intellectual Property</h2>
        <p>All content on this website, including text, images, logos, and designs, is the property of PanVero and is protected by copyright and trademark laws. Unauthorized use is prohibited.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">8. Limitation of Liability</h2>
        <p>PanVero shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website. Our total liability shall not exceed the amount paid for the product in question.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">9. Contact</h2>
        <p>For questions regarding these terms, contact us at haaanikaka@outlook.com.</p>
      </section>
    </div>
  </main>
);

export default TermsOfService;
