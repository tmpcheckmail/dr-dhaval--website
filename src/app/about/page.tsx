import type { Metadata } from 'next';
import Link from 'next/link';
import { DisclaimerBox, CalloutBox } from '@/components/ui';

export const metadata: Metadata = {
  title: 'About Dr Dhaval Kulkarni',
  description: 'Professional profile of Dr Dhaval Kulkarni, MBBS MD Radiodiagnosis, Lead and Senior Consultant Radiologist at KIMS Hospitals Bangalore. Areas of interest, values, and teaching focus.',
};

const values = [
  { v: 'Diagnostic Accuracy', d: 'Systematic, evidence-based image interpretation as the foundation of every report.' },
  { v: 'Structured Communication', d: 'Reports that are clear, consistent, and actionable for the treating team.' },
  { v: 'Patient Safety', d: 'Appropriate investigation selection, contrast precautions, and radiation awareness.' },
  { v: 'Clinical Collaboration', d: 'Radiology as an active partner in the multidisciplinary care team.' },
  { v: 'Continuous Learning', d: 'Staying current with evolving modalities, protocols, and evidence in imaging.' },
  { v: 'Teaching and Mentorship', d: 'Building the next generation of careful, thoughtful diagnostic radiologists.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">About</p>
          <h1>Dr Dhaval Kulkarni</h1>
          <p>MBBS, MD Radiodiagnosis · Lead and Senior Consultant Radiologist</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '4rem', alignItems: 'start' }}>
          <div>
            <span className="section-label">Professional Summary</span>
            <div className="rule-gold" />
            <div className="prose">
              <p style={{ fontSize: 'var(--text-lg)', color: 'var(--color-text-mid)', lineHeight: 1.75 }}>
                Dr Dhaval Kulkarni is Lead and Senior Consultant Radiologist in the Department of Radiology at KIMS Hospitals, Bangalore. With a foundation in MBBS and a postgraduate qualification in MD Radiodiagnosis, he brings a structured, evidence-based approach to diagnostic imaging across a wide range of clinical subspecialties.
              </p>
              <p>
                His practice spans cross-sectional imaging including CT, MRI, and ultrasound, with particular focus on oncological imaging, musculoskeletal radiology, and chest imaging. He is deeply invested in structured reporting as a tool for improving clinical communication, and in the thoughtful integration of AI-assisted workflows into radiology practice.
              </p>
              <p>
                As a senior consultant, Dr Kulkarni works closely with multidisciplinary teams, contributes to departmental quality initiatives, and focuses on improving radiology turnaround time without compromising diagnostic accuracy. His interest in resident teaching and protocol standardisation reflects a broader commitment to raising the standard of radiology practice.
              </p>

              <h3 style={{ marginTop: '2.5rem' }}>Areas of Radiology Interest</h3>
              <ul>
                <li>Oncological imaging: staging, response assessment, and follow-up protocols</li>
                <li>Chest imaging: HRCT for ILD, CT lung cancer staging, pulmonary vascular disease</li>
                <li>Musculoskeletal MRI: joints, spine, and soft tissue</li>
                <li>Abdominal and pelvic imaging: hepatobiliary, gynaecological oncology</li>
                <li>Emergency radiology: stroke imaging, acute abdomen, trauma</li>
                <li>Structured reporting and reporting quality improvement</li>
                <li>AI-assisted workflow in diagnostic radiology</li>
              </ul>

              <h3 style={{ marginTop: '2.5rem' }}>Leadership and Departmental Workflow</h3>
              <p>
                In his leadership role at KIMS Hospitals, Dr Kulkarni has been involved in developing radiology department workflows, implementing structured reporting systems, and managing quality benchmarks including turnaround time (TAT) and critical finding communication protocols. He believes that a well-organised radiology department improves outcomes for patients, referring doctors, and radiology technologists alike.
              </p>

              <h3 style={{ marginTop: '2.5rem' }}>Teaching and Structured Reporting</h3>
              <p>
                Dr Kulkarni is committed to radiology education at the trainee and consultant level. His teaching focus includes systematic image review approaches, structured reporting frameworks, imaging pitfalls, and protocol-driven case discussions. He is a proponent of using Markdown-based reporting templates as a practical tool for standardising reports across a department.
              </p>

              <h3 style={{ marginTop: '2.5rem' }}>AI in Radiology Workflow</h3>
              <p>
                He follows developments in AI-assisted radiology with measured interest, focusing on areas where algorithmic tools can complement — rather than replace — radiologist judgment. Priority areas include AI-based prioritisation queues for emergency imaging, structured report auto-population, and incidental finding flagging.
              </p>
            </div>
          </div>

          <aside style={{ position: 'sticky', top: '88px' }}>
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <span className="section-label">Current Position</span>
              <p style={{ fontWeight: 600, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>Lead and Senior Consultant</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>Department of Radiology<br />KIMS Hospitals, Bangalore</p>
              <div className="rule-gold" style={{ margin: '1rem 0' }} />
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-mid)' }}>Qualifications</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>MBBS<br />MD Radiodiagnosis</p>
            </div>

            <div className="card">
              <span className="section-label">Quick Links</span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  { label: 'Patient Education', href: '/for-patients' },
                  { label: 'Doctor Guides', href: '/for-doctors' },
                  { label: 'Reporting Templates', href: '/structured-reporting' },
                  { label: 'Teaching Cases', href: '/radiology-learning' },
                  { label: 'Articles', href: '/articles' },
                  { label: 'Contact', href: '/contact' },
                ].map(l => (
                  <li key={l.href} style={{ borderBottom: '1px solid var(--color-border)', padding: '0.5rem 0' }}>
                    <Link href={l.href} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-teal)', fontWeight: 500 }}>
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <span className="section-label">Professional Values</span>
          <h2 style={{ marginBottom: '2rem' }}>Principles that guide the practice</h2>
          <div className="grid-3">
            {values.map(v => (
              <div key={v.v} style={{ padding: '1.5rem 0', borderTop: '2px solid var(--color-gold)' }}>
                <h4 style={{ marginBottom: '0.5rem', fontSize: 'var(--text-base)' }}>{v.v}</h4>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 0 }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-narrow">
          <DisclaimerBox>
            The information on this page is for professional identification purposes only. This website does not represent official communications from KIMS Hospitals. Patients requiring medical advice should contact their treating physician directly or visit the hospital.
          </DisclaimerBox>
        </div>
      </section>
    </>
  );
}
