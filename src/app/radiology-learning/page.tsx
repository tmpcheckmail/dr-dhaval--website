import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllContent } from '@/lib/content';
import { CaseCard, SectionHeader, CalloutBox } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Radiology Learning Hub – Teaching Cases, Pearls, and Resident Resources',
  description: 'Radiology teaching cases, imaging pearls, common pitfalls, anatomy review, and viva questions for radiology trainees and practising radiologists.',
};

const staticCases = [
  { slug: 'bronchus-cutoff-sign', title: 'Bronchus Cut-off Sign: Infection vs Malignancy on CT Chest', description: 'Systematic approach to evaluating an obstructed bronchus on CT — distinguishing infectious consolidation from endobronchial malignancy.', category: 'Chest', tags: ['CT', 'Chest', 'Lung Cancer', 'Teaching Case'] },
  { slug: 'distal-cbd-stricture', title: 'Distal CBD Stricture: Imaging Approach', description: 'A structured approach to distal common bile duct stricture on CT and MRCP — key findings and differential diagnosis framework.', category: 'Abdomen', tags: ['MRI', 'CT', 'Hepatobiliary', 'Teaching Case'] },
  { slug: 'oroantral-communication', title: 'Maxillary Sinus Floor Defect and Oroantral Communication on CT PNS', description: 'CT paranasal sinus findings in oroantral communication — what to look for and how to report it.', category: 'Head & Neck', tags: ['CT', 'PNS', 'Head and Neck', 'Teaching Case'] },
  { slug: 'lung-cancer-staging-checklist', title: 'Lung Cancer Staging CT: A Systematic Reporting Approach', description: 'Step-by-step structured approach to staging CT for lung cancer — primary tumour, mediastinum, nodes, and extrathoracic sites.', category: 'Oncology', tags: ['CT', 'Lung Cancer', 'Staging', 'Teaching Case'] },
  { slug: 'post-op-abdomen-ct-approach', title: 'Post-operative Abdomen CT: Reporting Framework', description: 'How to systematically approach a CT of the post-surgical abdomen — what to look for and common complications by procedure type.', category: 'Abdomen', tags: ['CT', 'Post-operative', 'Abdomen', 'Teaching Case'] },
];

const categories = [
  { label: 'Case of the Week', icon: '📋', desc: 'A new teaching case each week covering an important pattern, finding, or diagnostic principle.' },
  { label: 'Imaging Pearls', icon: '💡', desc: 'High-yield tips for pattern recognition, protocol selection, and avoiding common reporting errors.' },
  { label: 'Reporting Pitfalls', icon: '⚠️', desc: 'Common mistakes in radiology reporting — with strategies to avoid them.' },
  { label: 'Anatomy Review', icon: '🔬', desc: 'Systematic anatomy guides for key regions — oriented toward the radiological perspective.' },
  { label: 'Protocol Notes', icon: '📑', desc: 'Explanations of CT and MRI protocol choices and how they affect image interpretation.' },
  { label: 'Viva Questions', icon: '🎓', desc: 'Resident viva-style questions with structured answers for exam and interview preparation.' },
];

export default function RadiologyLearningPage() {
  const cases = getAllContent('cases');
  const displayCases = cases.length > 0 ? cases : staticCases.map(c => ({
    ...c, date: '', author: '', disclaimer: '', featured: false
  }));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Radiology Learning</p>
          <h1>Teaching cases and imaging pearls</h1>
          <p>A growing educational resource for radiology trainees, residents, and practising radiologists — cases, protocols, anatomy, and viva preparation.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <SectionHeader label="Learning Categories" title="What you will find here" />
          <div className="grid-3">
            {categories.map(c => (
              <div key={c.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.25rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '1.5rem', flexShrink: 0 }} aria-hidden>{c.icon}</span>
                <div>
                  <h4 style={{ fontSize: 'var(--text-base)', marginBottom: '0.35rem' }}>{c.label}</h4>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 0 }}>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader label="Teaching Cases" title="Case-based learning" subtitle="De-identified cases with a structured teaching discussion. All imaging has been anonymised." />
          <CalloutBox title="De-identification notice">
            All teaching cases presented on this platform are fully de-identified. No patient-identifiable information is included. Case discussions are for educational purposes only.
          </CalloutBox>
          <div className="grid-3" style={{ marginTop: '2rem' }}>
            {displayCases.map((c: any) => (
              <CaseCard
                key={c.slug}
                title={c.title}
                description={c.description}
                modality={c.tags?.[0] || 'CT'}
                category={c.category}
                href={`/radiology-learning/${c.slug}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
