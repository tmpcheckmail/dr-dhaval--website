import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllContent } from '@/lib/content';
import { TemplateCard, CalloutBox, SectionHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Structured Reporting Templates – CT and MRI',
  description: 'Standardised structured reporting templates for CT, MRI, and CT angiography. Lung cancer, ILD, rectal cancer, cervical cancer, knee MRI, spine MRI, and more.',
};

const staticTemplates = [
  { slug: 'ct-chest-lung-cancer', title: 'CT Chest – Lung Cancer Staging', modality: 'CT', indication: 'Staging and follow-up assessment of lung malignancy including primary tumour, mediastinal nodes, and extrathoracic sites.' },
  { slug: 'ct-abdomen-pelvis-malignancy', title: 'CT Abdomen & Pelvis – Oncology', modality: 'CT', indication: 'Staging, restaging, and treatment response in abdominal and pelvic malignancies.' },
  { slug: 'hrct-thorax-ild', title: 'HRCT Thorax – ILD', modality: 'HRCT', indication: 'Characterisation and pattern analysis for interstitial lung disease.' },
  { slug: 'ct-pns', title: 'CT Paranasal Sinuses', modality: 'CT', indication: 'Chronic sinusitis, sinonasal tumours, pre-FESS planning.' },
  { slug: 'mri-knee', title: 'MRI Knee', modality: 'MRI', indication: 'Internal derangement, meniscal and ligament assessment, articular cartilage.' },
  { slug: 'mri-lumbar-spine', title: 'MRI Lumbar Spine', modality: 'MRI', indication: 'Disc disease, nerve root compression, canal stenosis, spondylolisthesis.' },
  { slug: 'mri-pelvis-cervical-cancer', title: 'MRI Pelvis – Cervical Cancer', modality: 'MRI', indication: 'Staging and local extent of cervical carcinoma for treatment planning.' },
  { slug: 'mri-pelvis-rectal-cancer', title: 'MRI Pelvis – Rectal Cancer', modality: 'MRI', indication: 'Rectal carcinoma staging: T-stage, mesorectal fascia, nodal status, EMVI.' },
  { slug: 'ct-angiography-aorta', title: 'CT Angiography – Aorta', modality: 'CTA', indication: 'Aortic aneurysm, dissection, post-operative surveillance, and vascular anatomy.' },
  { slug: 'ct-kub', title: 'CT KUB', modality: 'CT', indication: 'Renal colic, urinary calculi, ureteric obstruction.' },
  { slug: 'post-op-abdomen-ct', title: 'Post-operative Abdomen CT', modality: 'CT', indication: 'Assessment of post-surgical abdomen: complications, collections, anastomotic integrity.' },
  { slug: 'stroke-ct-mri-checklist', title: 'Stroke CT / MRI Checklist', modality: 'CT / MRI', indication: 'Acute stroke pathway: NCCT, CTA, MRI DWI — systematic reporting checklist.' },
];

export default function StructuredReportingPage() {
  const contentTemplates = getAllContent('reporting-templates');
  type TemplateItem = { slug: string; title: string; description: string; category: string; tags: string[]; date: string; author: string; disclaimer: string; featured: boolean; modality?: string; indication?: string; };
  const displayTemplates: TemplateItem[] = contentTemplates.length > 0 ? contentTemplates as TemplateItem[] : staticTemplates.map(t => ({
    ...t, description: t.indication, category: t.modality, tags: [t.modality], date: '', author: '', disclaimer: '', featured: false
  }));

  const byModality: Record<string, TemplateItem[]> = {};
  displayTemplates.forEach(t => {
    const mod = t.category || 'Other';
    if (!byModality[mod]) byModality[mod] = [];
    byModality[mod].push(t);
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Structured Reporting</p>
          <h1>Standardised reporting templates</h1>
          <p>Comprehensive checklists and structured report formats for key CT and MRI examinations — designed to improve consistency, completeness, and clinical communication.</p>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <CalloutBox title="About These Templates">
            These templates represent a structured approach to reporting key imaging examinations. They are intended as a framework to support systematic image review and ensure all clinically important findings are addressed. Local departmental protocols and clinical context always take precedence. Templates are periodically reviewed and updated.
          </CalloutBox>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader label="Templates" title="Browse by modality" />
          {Object.entries(byModality).map(([mod, items]) => (
            <div key={mod} style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--color-gold)', display: 'inline-block' }}>
                {mod}
              </h3>
              <div className="grid-4">
                {items.map((t: any) => (
                  <TemplateCard
                    key={t.slug}
                    title={t.title}
                    indication={t.description || t.indication}
                    modality={t.category || t.modality}
                    href={`/structured-reporting/${t.slug}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
