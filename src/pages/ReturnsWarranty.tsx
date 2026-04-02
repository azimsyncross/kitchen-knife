const ReturnsWarranty = () => (
  <main className="container py-16 md:py-24 max-w-3xl mx-auto">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Returns & Warranty</h1>
    <div className="prose prose-sm text-muted-foreground space-y-6">
      
      <Section title="Our Warranty">
        <p>PanVero cookware is crafted to endure. We stand behind the quality of our products with a Limited Lifetime Warranty against manufacturing defects in materials and workmanship when used under normal household conditions.</p>
      </Section>

      <Section title="What the Warranty Covers">
        <ul className="list-disc pl-5 space-y-1">
          <li>Defects in materials and workmanship.</li>
          <li>Structural integrity of the cookware over time resulting from normal usage.</li>
        </ul>
      </Section>

      <Section title="What is NOT Covered">
        <ul className="list-disc pl-5 space-y-1">
          <li>Damage caused by misuse, abuse, or negligence (e.g., thermal shock, dropping).</li>
          <li>Minor cosmetic blemishes, scratches, or discoloration that do not affect the performance of the product.</li>
          <li>Damage from commercial, non-residential use.</li>
        </ul>
      </Section>

      <Section title="Returns Policy">
        <p>We want you to be completely satisfied with your purchase. If you are not entirely happy, we offer a 30-day return window from the date of delivery for unused items in their original packaging.</p>
        <p>To initiate a return or submit a warranty claim, please contact us at haaanikaka@outlook.com with your order number and photos of the issue (if applicable). We will guide you through the process.</p>
      </Section>

      <Section title="Note on Returns">
        <p>Please note that shipping costs for returns may apply unless the return is due to a defect or error on our part.</p>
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

export default ReturnsWarranty;
