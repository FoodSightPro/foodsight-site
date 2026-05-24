const contactEmail = 'support@foodsightpro.com';

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <p className="section-kicker">FoodSight Pro</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: May 20, 2026</p>

        <section className="legal-section">
          <h2>Overview</h2>
          <p>
            FoodSight Pro provides restaurant operators with software for profit visibility, baseline analysis,
            inventory workflows, vendor intelligence, and operational reporting. This Privacy Policy explains how we
            collect, use, and protect information when restaurants use our website, request a demo, or access the
            FoodSight Pro platform.
          </p>
        </section>

        <section className="legal-section">
          <h2>Information We Collect</h2>
          <p>We may collect business contact information, account details, and operational data needed to provide the platform.</p>
          <ul>
            <li>Name, business email, phone number, restaurant name, and role</li>
            <li>Account credentials and authentication metadata</li>
            <li>Operational and configuration data submitted through the platform</li>
            <li>Usage analytics needed to improve platform reliability and performance</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>How We Use Information</h2>
          <ul>
            <li>Provide access to FoodSight Pro and support onboarding</li>
            <li>Respond to demo requests, pilot requests, and customer support inquiries</li>
            <li>Operate product features such as reporting, uploads, integrations, and account management</li>
            <li>Maintain security, diagnose issues, and improve the platform</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Sharing</h2>
          <p>
            We do not sell personal information. We may share data with service providers that help us host, secure,
            and operate FoodSight Pro, or when required for legal compliance.
          </p>
        </section>

        <section className="legal-section">
          <h2>Data Security</h2>
          <p>
            We use commercially reasonable administrative, technical, and organizational safeguards designed to protect
            information processed through FoodSight Pro.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact</h2>
          <p>
            Questions about this Privacy Policy can be sent to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
