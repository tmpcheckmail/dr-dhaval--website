import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard, CalloutBox, SectionHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'For Referring Doctors – Imaging Guides and Protocol Checklists',
  description: 'Imaging protocol guides, CT and MRI request checklists, contrast precautions, and advice for improving radiology communication for referring physicians. By Dr Dhaval Kulkarni.',
};

const guides = [
  { title: 'CT Abdomen Request Checklist', desc: 'Clinical information to include when requesting a CT abdomen — ensuring appropriate protocol selection.', slug: 'ct-abdomen-checklist', tag: 'CT' },
  { title: 'CT Chest Protocol Guide', desc: 'Overview of available CT chest protocols and when to use each — routine, HRCT, pulmonary angiography, and more.', slug: 'ct-chest-protocol', tag: 'CT' },
  { title: 'Oncology Follow-up Imaging Checklist', desc: 'Key information to include in an oncology imaging request to enable appropriate comparison and staging.', slug: 'oncology-followup-checklist', tag: 'Oncology' },
  { title: 'Stroke Imaging Request Checklist', desc: 'What to include in an acute stroke imaging request and understanding the CT/MRI stroke protocol outputs.', slug: 'stroke-imaging-checklist', tag: 'Emergency' },
  { title: 'When to Choose CT vs MRI', desc: 'A practical decision framework for selecting the appropriate modality based on clinical question, urgency, and patient factors.', slug: 'ct-vs-mri', tag: 'Protocols' },
  { title: 'Contrast Precautions and Renal Function', desc: 'Guidance on contrast administration, creatinine thresholds, eGFR cutoffs, and when to withhold contrast.', slug: 'contrast-precautions-renal', tag: 'Safety' },
  { title: 'How Good Clinical History Improves Reporting', desc: 'Why detailed clinical information transforms the quality of radiology reports — and what to include.', slug: 'clinical-history-importance', tag: 'Communication' },
  { title: 'Emergency Radiology Communication Checklist', desc: 'How to communicate urgent and critical imaging findings effectively between the radiology department and treating teams.', slug: 'emergency-radiology-communication', tag: 'Emergency' },
];

export default function ForDoctorsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">For Referring Doctors</p>
          <h1>Imaging guides and protocol checklists</h1>
          <p>Practical resources to help referring clinicians select the right investigation, provide effective clinical history, and understand imaging reports.</p>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <CalloutBox title="A note on these guides">
            These guides are intended to support — not replace — direct communication between referring clinicians and the radiology department. For complex or unusual cases, direct consultation with a radiologist is always encouraged. Protocol selection is ultimately confirmed by the radiology team based on clinical information provided.
          </CalloutBox>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader label="Clinical Guides" title="Protocol and request guides for referring physicians" />
          <div className="grid-3">
            {guides.map(g => (
              <ArticleCard
                key={g.slug}
                title={g.title}
                description={g.desc}
                category={g.tag}
                href={`/for-doctors/${g.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-navy)' }}>
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '1rem' }}>Structured Reporting Templates</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: 'var(--text-lg)' }}>
            Standardised report templates for CT, MRI, and CT angiography studies — useful for understanding what your radiologist looks for and how reports are structured.
          </p>
          <Link href="/structured-reporting" className="btn btn-gold">Browse Reporting Templates →</Link>
        </div>
      </section>
    </>
  );
}
