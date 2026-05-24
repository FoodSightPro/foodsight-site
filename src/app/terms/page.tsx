const contactEmail = 'support@foodsightpro.com';

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <p className="section-kicker">FoodSight Pro</p>
        <h1>Terms of Use</h1>
        <p className="legal-updated">Last updated: May 20, 2026</p>

        <section className="legal-section">
          <h2>Use of the Service</h2>
          <p>
            FoodSight Pro is provided for business use by restaurant operators, managers, and authorized team members.
            Customers are responsible for maintaining the confidentiality of account credentials and using the platform
            in compliance with applicable laws and agreements.
          </p>
        </section>

        <section className="legal-section">
          <h2>Platform Access</h2>
          <p>
            Access to certain features may depend on account status, integrations, data completeness, onboarding
            requirements, or pilot availability. We may update or improve the service over time.
          </p>
        </section>

        <section className="legal-section">
          <h2>Customer Data</h2>
          <p>
            Customers retain responsibility for the accuracy and rights associated with the business data they upload,
            connect, or manage in FoodSight Pro.
          </p>
        </section>

        <section className="legal-section">
          <h2>No Guaranteed Results</h2>
          <p>
            FoodSight Pro is designed to help identify patterns, risks, and recovery opportunities. It does not
            guarantee specific financial outcomes, savings amounts, or business results.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact</h2>
          <p>
            Questions about these Terms can be sent to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
