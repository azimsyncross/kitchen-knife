const PrivacyPolicy = () => (
  <main className="container py-16 md:py-24 max-w-3xl mx-auto">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
    <div className="prose prose-sm text-muted-foreground space-y-6">
      <p className="text-sm">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">1. Information We Collect</h2>
        <p>We collect information you provide directly, including your name, email address, shipping address, phone number, and payment information when you make a purchase. We also automatically collect certain information about your device and usage of our website.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">2. How We Use Your Information</h2>
        <p>We use the information we collect to process orders, communicate with you, improve our services, and comply with legal obligations. We may also use your information to send promotional communications with your consent.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">3. Information Sharing</h2>
        <p>We do not sell your personal information. We may share your information with service providers who assist in operating our website, processing payments, and fulfilling orders. We may also disclose information when required by law.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">4. Cookies & Tracking</h2>
        <p>We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can manage your cookie preferences through your browser settings.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">5. Data Security</h2>
        <p>We implement industry-standard security measures to protect your personal information, including SSL encryption for all data transmissions and secure payment processing through Stripe.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">6. Your Rights</h2>
        <p>You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time by contacting us at haaanikaka@outlook.com.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">7. Contact Us</h2>
        <p>If you have questions about this Privacy Policy, please contact us at haaanikaka@outlook.com or write to us at West St Blue 503 Road, River, WI 53518, United States of America.</p>
      </section>
    </div>
  </main>
);

export default PrivacyPolicy;
