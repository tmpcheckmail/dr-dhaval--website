import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <style>{`
        .footer {
          background: var(--color-navy);
          color: rgba(255,255,255,0.65);
          padding: 3.5rem 0 1.5rem;
          font-size: 0.85rem;
          line-height: 1.7;
        }
        .footer-grid {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 2.5rem;
        }
        .footer-brand h3 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.15rem;
          color: white;
          margin-bottom: 0.5rem;
        }
        .footer-brand p {
          color: rgba(255,255,255,0.55);
          font-size: 0.8rem;
          margin-bottom: 0;
        }
        .footer-brand .dept {
          font-size: 0.78rem;
          color: rgba(201,169,110,0.8);
          margin-top: 0.5rem;
        }
        .footer-col h4 {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(201,169,110,0.9);
          margin-bottom: 0.9rem;
        }
        .footer-col ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-col li { margin-bottom: 0.4rem; }
        .footer-col a {
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: color 0.15s;
          font-size: 0.82rem;
        }
        .footer-col a:hover { color: white; }
        .footer-bottom {
          max-width: 1100px;
          margin: 0 auto;
          padding: 1.5rem 1.5rem 0;
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .footer-disclaimer {
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(168,135,74,0.2);
          border-radius: 6px;
          padding: 1rem 1.25rem;
          font-size: 0.78rem;
          color: rgba(255,255,255,0.5);
          margin-bottom: 1.25rem;
          line-height: 1.65;
        }
        .footer-disclaimer strong {
          color: rgba(201,169,110,0.9);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-size: 0.72rem;
          display: block;
          margin-bottom: 0.35rem;
        }
        .footer-copy {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          font-size: 0.76rem;
          color: rgba(255,255,255,0.35);
        }
        .footer-links-row {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
        .footer-links-row a {
          color: rgba(255,255,255,0.4);
          text-decoration: none;
          transition: color 0.15s;
        }
        .footer-links-row a:hover { color: white; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
          .footer-copy { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
      <footer className="footer" role="contentinfo">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Dr Dhaval Kulkarni</h3>
            <p>MBBS, MD Radiodiagnosis<br />Lead and Senior Consultant Radiologist</p>
            <p className="dept">Department of Radiology<br />KIMS Hospitals, Bangalore</p>
          </div>
          <div className="footer-col">
            <h4>For Patients</h4>
            <ul>
              <li><Link href="/for-patients/what-is-ct-scan">What is a CT Scan?</Link></li>
              <li><Link href="/for-patients/what-is-mri">What is an MRI?</Link></li>
              <li><Link href="/for-patients/mri-safety">MRI Safety</Link></li>
              <li><Link href="/for-patients">All Patient Guides</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>For Doctors</h4>
            <ul>
              <li><Link href="/for-doctors/ct-vs-mri">CT vs MRI Guide</Link></li>
              <li><Link href="/for-doctors/ct-abdomen-checklist">CT Abdomen Checklist</Link></li>
              <li><Link href="/structured-reporting">Reporting Templates</Link></li>
              <li><Link href="/for-doctors">All Doctor Guides</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Learn Radiology</h4>
            <ul>
              <li><Link href="/radiology-learning">Teaching Cases</Link></li>
              <li><Link href="/radiology-learning">Imaging Pearls</Link></li>
              <li><Link href="/articles">Articles</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-disclaimer">
            <strong>Medical Disclaimer</strong>
            The content on this website is intended for general educational and informational purposes only. It does not constitute medical advice, diagnosis, or treatment. All imaging and clinical decisions should be made by qualified healthcare professionals based on complete clinical assessment. Patients are advised to consult their treating physician before acting on any information presented here. This website does not offer online consultations or emergency medical advice.
          </div>
          <div className="footer-copy">
            <span>© {year} Dr Dhaval Kulkarni. Educational content only. Not a substitute for professional medical consultation.</span>
            <div className="footer-links-row">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/content-disclaimer">Content Disclaimer</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
