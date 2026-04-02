const CookiesPolicy = () => (
  <main className="container py-16 md:py-24 max-w-3xl mx-auto">
    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Cookies Policy</h1>
    <div className="prose prose-sm text-muted-foreground space-y-6">
      <p className="text-sm">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">What Are Cookies?</h2>
        <p>Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and improve your browsing experience.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">How We Use Cookies</h2>
        <p>PanVero uses cookies for the following purposes:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Essential Cookies:</strong> Required for the website to function, such as maintaining your shopping cart and session.</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website to improve performance and content.</li>
          <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements and track campaign effectiveness.</li>
          <li><strong>Preference Cookies:</strong> Remember your settings and choices, such as language or region.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Third-Party Cookies</h2>
        <p>We may use third-party services such as Google Analytics and Stripe that set their own cookies. These cookies are governed by the respective third party's privacy policy.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Managing Cookies</h2>
        <p>You can control and manage cookies through your browser settings. Most browsers allow you to block or delete cookies. However, disabling essential cookies may affect the functionality of our website.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Cookie Retention</h2>
        <p>Session cookies are deleted when you close your browser. Persistent cookies remain on your device for a set period or until you manually delete them. Analytics cookies are typically retained for up to 2 years.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Updates to This Policy</h2>
        <p>We may update this Cookies Policy from time to time. Changes will be posted on this page with an updated revision date.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-foreground">Contact Us</h2>
        <p>If you have questions about our use of cookies, contact us at haaanikaka@outlook.com.</p>
      </section>
    </div>
  </main>
);

export default CookiesPolicy;
