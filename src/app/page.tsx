import Link from 'next/link';
import { getAllContent } from '@/lib/content';
import { ArticleCard, TemplateCard, CaseCard, SectionHeader, DisclaimerBox } from '@/components/ui';

export default function HomePage() {
  const articles = getAllContent('articles').slice(0, 3);
  const templates = getAllContent('reporting-templates').slice(0, 4);
  const cases = getAllContent('cases').slice(0, 3);

  return (
    <>
      {/* ── Hero ── */}
      <section style={{
        background: 'linear-gradient(160deg, var(--color-navy) 0%, #0F1E36 100%)',
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 75% 50%, rgba(168,135,74,0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} aria-hidden />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '80px',
          background: 'linear-gradient(to bottom, transparent, var(--color-bg))',
          pointerEvents: 'none',
        }} aria-hidden />
        <div className="container" style={{ position: 'relative', padding: '5rem 1.5rem 7rem' }}>
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 600,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'rgba(201,169,110,0.85)', marginBottom: '1.5rem'
          }}>
            Radiology Knowledge Platform
          </p>
          <h1 style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,5vw,3.5rem)',
            color: 'white', lineHeight: 1.18, fontWeight: 600,
            maxWidth: '780px', marginBottom: '1.5rem', letterSpacing: '-0.02em'
          }}>
            Radiology insights, structured reporting, and imaging education
          </h1>
          <p style={{
            fontSize: 'clamp(1rem,2vw,1.2rem)', color: 'rgba(255,255,255,0.7)',
            maxWidth: '580px', marginBottom: '2.5rem', lineHeight: 1.7
          }}>
            A professional knowledge platform by Dr Dhaval Kulkarni, Senior Consultant Radiologist at KIMS Hospitals, Bangalore.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/for-patients" className="btn btn-gold">For Patients</Link>
            <Link href="/for-doctors" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>For Referring Doctors</Link>
            <Link href="/structured-reporting" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>Reporting Templates</Link>
          </div>
        </div>
      </section>

      {/* ── Brief Introduction ── */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '2rem', alignItems: 'center' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'var(--color-navy)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <span style={{ fontSize: '2rem', color: 'rgba(201,169,110,0.9)' }}>DK</span>
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>Dr Dhaval Kulkarni</h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                MBBS, MD Radiodiagnosis · Lead and Senior Consultant, Department of Radiology, KIMS Hospitals, Bangalore
              </p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-mid)', marginBottom: 0, lineHeight: 1.7 }}>
                This platform is a resource for patients seeking to understand their imaging investigations, for referring physicians who value well-informed imaging requests, and for radiology learners building their clinical foundation. The focus here is on education, clarity, and the principles of structured communication in diagnostic imaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Three audience cards ── */}
      <section className="section">
        <div className="container">
          <SectionHeader label="Who is this for?" title="A resource for every stakeholder in radiology" />
          <div className="grid-3">
            {[
              {
                icon: '🏥',
                title: 'For Patients',
                desc: 'Plain-language guides explaining CT, MRI, ultrasound, and what different radiology reports mean for you.',
                href: '/for-patients',
                btnClass: 'btn-gold',
                btnLabel: 'Patient Guides',
              },
              {
                icon: '👨‍⚕️',
                title: 'For Referring Doctors',
                desc: 'Protocol checklists, appropriate investigation selection guides, and tips to improve reporting through better clinical history.',
                href: '/for-doctors',
                btnClass: 'btn-primary',
                btnLabel: 'Clinical Guides',
              },
              {
                icon: '📚',
                title: 'For Radiology Learners',
                desc: 'Teaching cases, imaging pearls, structured reporting principles, and viva preparation for residents and fellows.',
                href: '/radiology-learning',
                btnClass: 'btn-teal',
                btnLabel: 'Learning Hub',
              },
            ].map(c => (
              <div key={c.href} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <span style={{ fontSize: '2rem' }} aria-hidden>{c.icon}</span>
                <h3 style={{ fontSize: 'var(--text-xl)' }}>{c.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', flexGrow: 1 }}>{c.desc}</p>
                <Link href={c.href} className={`btn ${c.btnClass}`} style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
                  {c.btnLabel} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Structured Reporting ── */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <SectionHeader
            label="Structured Reporting"
            title="Reporting templates for key imaging studies"
            subtitle="Standardised checklists and impression formats that improve clarity, completeness, and communication."
          />
          {templates.length > 0 ? (
            <div className="grid-4">
              {templates.map(t => (
                <TemplateCard
                  key={t.slug}
                  title={t.title}
                  indication={t.description}
                  modality={t.tags?.[0] || t.category}
                  href={`/structured-reporting/${t.slug}`}
                />
              ))}
            </div>
          ) : (
            <TemplateGrid />
          )}
          <div style={{ marginTop: '2rem' }}>
            <Link href="/structured-reporting" className="btn btn-outline">View All Templates →</Link>
          </div>
        </div>
      </section>

      {/* ── Featured Articles ── */}
      <section className="section">
        <div className="container">
          <SectionHeader label="Articles" title="Recent writings on radiology practice" />
          {articles.length > 0 ? (
            <div className="grid-3">
              {articles.map(a => (
                <ArticleCard
                  key={a.slug}
                  title={a.title}
                  description={a.description}
                  category={a.category}
                  date={a.date}
                  href={`/articles/${a.slug}`}
                  featured={a.featured}
                />
              ))}
            </div>
          ) : (
            <FallbackArticles />
          )}
          <div style={{ marginTop: '2rem' }}>
            <Link href="/articles" className="btn btn-outline">All Articles →</Link>
          </div>
        </div>
      </section>

      {/* ── Teaching Cases ── */}
      <section className="section" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="section-label" style={{ color: 'rgba(201,169,110,0.85)' }}>Radiology Learning</span>
            <h2 style={{ color: 'white' }}>Case-based teaching and imaging pearls</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '0.75rem', maxWidth: '580px' }}>
              A growing library of de-identified teaching cases, pattern recognition guides, and structured learning content for radiology trainees and practising radiologists.
            </p>
          </div>
          {cases.length > 0 ? (
            <div className="grid-3">
              {cases.map(c => (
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
          ) : (
            <FallbackCases />
          )}
          <div style={{ marginTop: '2rem' }}>
            <Link href="/radiology-learning" className="btn btn-gold">Explore Teaching Hub →</Link>
          </div>
        </div>
      </section>

      {/* ── Disclaimer ── */}
      <section className="section-sm">
        <div className="container-narrow">
          <DisclaimerBox>
            The content on this website is for educational purposes only and does not constitute medical advice, diagnosis, or treatment. Patients should consult their treating physician for all clinical decisions. Radiology reports and imaging interpretations require full clinical correlation and direct physician oversight. No patient-specific consultations are provided through this platform.
          </DisclaimerBox>
        </div>
      </section>
    </>
  );
}

/* Fallback static content if no markdown files exist yet */
function TemplateGrid() {
  const templates = [
    { title: 'CT Chest – Lung Cancer', modality: 'CT', indication: 'Staging and follow-up of lung malignancy', slug: 'ct-chest-lung-cancer' },
    { title: 'HRCT Thorax – ILD', modality: 'CT', indication: 'Characterisation of interstitial lung disease', slug: 'hrct-thorax-ild' },
    { title: 'MRI Lumbar Spine', modality: 'MRI', indication: 'Disc disease, nerve root compression, canal stenosis', slug: 'mri-lumbar-spine' },
    { title: 'MRI Pelvis – Rectal Cancer', modality: 'MRI', indication: 'Staging and planning for rectal carcinoma', slug: 'mri-pelvis-rectal-cancer' },
  ];
  return (
    <div className="grid-4">
      {templates.map(t => <TemplateCard key={t.slug} title={t.title} indication={t.indication} modality={t.modality} href={`/structured-reporting/${t.slug}`} />)}
    </div>
  );
}

function FallbackArticles() {
  const arts = [
    { title: 'Why Structured Reporting Improves Radiology Communication', desc: 'How moving from free-text to structured formats benefits referring doctors, patients, and radiologists alike.', category: 'Structured Reporting', slug: 'why-structured-reporting' },
    { title: 'The Role of AI in Daily Radiology Workflow', desc: 'A measured look at where AI tools currently add value in diagnostic imaging — and where human judgment remains essential.', category: 'AI in Radiology', slug: 'ai-in-radiology-workflow' },
    { title: 'Reducing Radiology TAT Without Compromising Quality', desc: 'Practical strategies for improving turnaround time in a busy radiology department while maintaining diagnostic accuracy.', category: 'Radiology Quality', slug: 'reducing-radiology-tat' },
  ];
  return (
    <div className="grid-3">
      {arts.map(a => <ArticleCard key={a.slug} title={a.title} description={a.desc} category={a.category} href={`/articles/${a.slug}`} />)}
    </div>
  );
}

function FallbackCases() {
  const cases = [
    { title: 'Bronchus Cut-off Sign: Infection vs Malignancy on CT Chest', desc: 'Systematic approach to evaluating an obstructed bronchus on CT — differentiating infectious from malignant causes.', modality: 'CT', category: 'Chest' },
    { title: 'Distal CBD Stricture: Imaging Approach', desc: 'Evaluating a distal common bile duct stricture on CT and MRI — key features to report and differential considerations.', modality: 'MRI / CT', category: 'Abdomen' },
    { title: 'Lung Cancer Staging CT: Reporting Checklist', desc: 'Structured approach to reporting a CT chest for lung cancer staging, covering primary tumour, nodes, and metastatic sites.', modality: 'CT', category: 'Oncology' },
  ];
  return (
    <div className="grid-3">
      {cases.map(c => <CaseCard key={c.title} title={c.title} description={c.desc} modality={c.modality} category={c.category} href="/radiology-learning" />)}
    </div>
  );
}
