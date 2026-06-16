import type { Metadata } from 'next';
import { DisclaimerBox, CalloutBox } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Contact – Dr Dhaval Kulkarni',
  description: 'Contact information for Dr Dhaval Kulkarni, Lead Radiologist at KIMS Hospitals Bangalore. Professional enquiries only. This website does not provide emergency medical advice or online consultations.',
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Contact</p>
          <h1>Get in touch</h1>
          <p>Professional and academic enquiries. This platform does not provide emergency medical advice or individual patient consultations.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <span className="section-label">Professional Address</span>
            <div className="rule-gold" />
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.75rem' }}>Dr Dhaval Kulkarni</h3>
              <p style={{ fontSize: 'var(--text-sm)', marginBottom: '0.25rem' }}>MBBS, MD Radiodiagnosis</p>
              <p style={{ fontSize: 'var(--text-sm)', marginBottom: '0.25rem' }}>Lead and Senior Consultant Radiologist</p>
              <p style={{ fontSize: 'var(--text-sm)', marginBottom: '0' }}>Department of Radiology</p>
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-navy)' }}>KIMS Hospitals, Bangalore</p>
            </div>

            <CalloutBox title="For clinical referrals">
              Imaging referrals are managed through the standard hospital booking process at KIMS Hospitals. Please contact the Radiology Department directly at the hospital for appointment scheduling or protocol-related queries.
            </CalloutBox>

            <div style={{ marginTop: '1.5rem' }}>
              <CalloutBox title="For academic and professional enquiries">
                For enquiries about structured reporting frameworks, departmental workflow collaboration, radiology education, or speaking and teaching opportunities, please use the contact form or reach out through official professional channels.
              </CalloutBox>
            </div>
          </div>

          <div>
            <span className="section-label">Contact Form</span>
            <div className="rule-gold" />
            <div className="card">
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                This form is for professional and academic enquiries only. Patient-specific queries, requests for medical advice, or emergency situations cannot be addressed through this platform.
              </p>
              <form action="#" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="Dr / Full name" />
                </div>
                <div>
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" />
                </div>
                <div>
                  <label htmlFor="affiliation">Hospital / Institution</label>
                  <input type="text" id="affiliation" name="affiliation" placeholder="Optional" />
                </div>
                <div>
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" name="subject" placeholder="Brief description of your enquiry" />
                </div>
                <div>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} placeholder="Your message..." />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ alignSelf: 'flex-start' }}
                >
                  Send Enquiry
                </button>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 0 }}>
                  * Contact form integration requires backend setup. See deployment notes for Netlify Forms or Formspree configuration.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <DisclaimerBox>
            <strong>Important Notice</strong>
            This website does not provide emergency medical advice. If you or someone you know is experiencing a medical emergency, please call emergency services (112) or go to the nearest emergency department immediately.
            <br /><br />
            This website does not offer online medical consultations, second opinion services, or remote radiology report review. Patients with queries about their radiology investigations should consult their treating physician.
          </DisclaimerBox>
        </div>
      </section>
    </>
  );
}
