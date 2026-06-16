import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllContent } from '@/lib/content';
import { ArticleCard, DisclaimerBox, SectionHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Patient Education – Understanding Your Radiology Investigation',
  description: 'Plain-language guides explaining CT scans, MRI, ultrasound, contrast injections, radiation safety, and how to read your radiology report. Educational content by Dr Dhaval Kulkarni.',
};

const fallbackArticles = [
  { title: 'What is a CT Scan?', desc: 'How CT works, what to expect, and why your doctor may have requested one.', slug: 'what-is-ct-scan' },
  { title: 'What is an MRI Scan?', desc: 'Understanding MRI — from the magnet to the report — in plain language.', slug: 'what-is-mri' },
  { title: 'Why Contrast is Given During CT or MRI', desc: 'What contrast agents do, why they are used, and what you need to tell your doctor.', slug: 'why-contrast-is-given' },
  { title: 'Is CT Radiation Harmful?', desc: 'A balanced, evidence-based explanation of radiation risk from CT scans.', slug: 'is-ct-radiation-harmful' },
  { title: 'How to Prepare for an Ultrasound', desc: 'Practical preparation tips for abdominal, pelvic, and obstetric ultrasound.', slug: 'how-to-prepare-for-ultrasound' },
  { title: 'Why Previous Scans Are Important', desc: 'Why radiologists request your old scans — and how they change interpretation.', slug: 'why-previous-scans-matter' },
  { title: 'How to Understand a Radiology Report', desc: 'A guide to the structure of a radiology report and the common terms used.', slug: 'understanding-radiology-report' },
  { title: 'What Does "Incidental Finding" Mean?', desc: 'When a scan finds something unexpected — what it means and what to do.', slug: 'what-is-incidental-finding' },
  { title: 'MRI Safety: Implants, Pacemakers, and Claustrophobia', desc: 'Important safety information before your MRI scan.', slug: 'mri-safety' },
  { title: 'What Patients Should Know Before Contrast Injection', desc: 'Allergies, kidney function, and what to tell your radiologist before contrast.', slug: 'before-contrast-injection' },
];

export default function ForPatientsPage() {
  const content = getAllContent('patient-education');
  const items = content.length > 0 ? content : fallbackArticles.map(a => ({ ...a, description: a.desc, category: 'Patient Education', date: '', tags: [], featured: false }));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Patient Education</p>
          <h1>Understanding your radiology investigation</h1>
          <p>Clear, reassuring guides to help patients and their families understand imaging procedures and reports — without the medical jargon.</p>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--color-warn-bg)', borderBottom: '1px solid var(--color-warn-border)' }}>
        <div className="container-narrow">
          <DisclaimerBox>
            These articles are for general educational purposes only. They do not constitute medical advice. Please consult your treating doctor for guidance specific to your condition and investigation. If you have concerns about your radiology report, speak with the doctor who ordered the scan.
          </DisclaimerBox>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader label="Patient Guides" title="Common questions about radiology" subtitle="Guides written to help patients make sense of their imaging journey — from booking a scan to reading the report." />
          <div className="grid-3">
            {items.map((a: any) => (
              <ArticleCard
                key={a.slug}
                title={a.title}
                description={a.description || a.desc}
                category="Patient Education"
                href={`/for-patients/${a.slug}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
