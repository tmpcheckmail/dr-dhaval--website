import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for the educational knowledge platform of Dr Dhaval Kulkarni, Radiologist.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Legal</p>
          <h1>Privacy Policy</h1>
          <p>How this website handles information. Last reviewed: January 2025.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-narrow prose">
          <h2>1. Overview</h2>
          <p>This website (the "Site") is a professional educational knowledge platform operated by Dr Dhaval Kulkarni. The Site is intended for general educational purposes and does not collect, process, or store personal health information of any kind.</p>

          <h2>2. Information Collected</h2>
          <p>The Site may collect limited, anonymous technical data through standard web analytics tools (e.g., page visits, device type, geographic region). This data is aggregated and non-identifiable, and is used solely to understand how educational content is accessed and to improve the Site.</p>
          <p>If a contact form is provided, the information submitted (name, email, message) is used solely to respond to the enquiry. It is not shared with third parties, used for marketing, or retained beyond the purpose of responding to the communication.</p>

          <h2>3. No Patient Data</h2>
          <p>This Site does not collect, store, or process any patient medical records, investigation reports, images, or personally identifiable health information. The Site does not offer medical consultations of any kind.</p>

          <h2>4. Cookies</h2>
          <p>The Site may use minimal cookies for technical operation (session management) and anonymous analytics. No advertising cookies or third-party tracking cookies are used.</p>

          <h2>5. Third-party Links</h2>
          <p>The Site may link to external resources (medical guidelines, journals, hospital websites). This privacy policy does not apply to third-party websites. Users are encouraged to review the privacy policies of any external sites visited.</p>

          <h2>6. Data Security</h2>
          <p>Reasonable technical measures are in place to protect any data transmitted through this Site. However, no internet transmission is completely secure, and users are advised not to transmit sensitive personal or medical information through web contact forms.</p>

          <h2>7. Changes to This Policy</h2>
          <p>This policy may be updated periodically. The date of the most recent review is stated above.</p>

          <h2>8. Contact</h2>
          <p>For queries regarding this privacy policy, please use the contact form on the <a href="/contact">Contact page</a>.</p>
        </div>
      </section>
    </>
  );
}
