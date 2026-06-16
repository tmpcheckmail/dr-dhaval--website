import { getContentBySlug, getAllSlugs } from '@/lib/content';
import { notFound } from 'next/navigation';
import { Breadcrumb, DisclaimerBox, TagList } from '@/components/ui';
import type { Metadata } from 'next';

const FOLDER = 'patient-education';

// Fallback static articles for build
const fallbackContent: Record<string, { title: string; html: string; description: string; tags: string[] }> = {
  'what-is-ct-scan': {
    title: 'What is a CT Scan?',
    description: 'How CT works, what to expect, and why your doctor may have requested one.',
    tags: ['CT', 'Patient Guide', 'Imaging Basics'],
    html: `
      <h2>What is computed tomography?</h2>
      <p>A CT (computed tomography) scan is a type of X-ray examination that uses a rotating X-ray machine and a computer to create detailed cross-sectional images of the body. Unlike a standard X-ray, which produces a single flat image, a CT scan produces many thin slices that can be viewed individually or reconstructed into three-dimensional images.</p>
      <h2>What happens during a CT scan?</h2>
      <p>You will be asked to lie on a motorised table that slides through a large, ring-shaped machine — the gantry. The machine rotates around you, taking X-ray images from many angles. Most CT scans are completed within 5–15 minutes. You will be asked to remain still and may be asked to hold your breath briefly during certain parts of the scan.</p>
      <h2>Does a CT scan hurt?</h2>
      <p>No, a CT scan is painless. If contrast dye is required, you will receive an intravenous (IV) injection, which may cause a brief warm sensation. The scanner makes humming or clicking sounds during the procedure — this is entirely normal.</p>
      <h2>Why has my doctor requested a CT scan?</h2>
      <p>CT scans provide detailed information about bones, organs, blood vessels, and soft tissues. Your doctor may request a CT scan to investigate symptoms, evaluate an injury, monitor a known condition, or guide treatment planning. The exact reason will be discussed with you by your treating physician.</p>
      <h2>Will I receive the results immediately?</h2>
      <p>The CT images are reviewed and reported by a qualified radiologist. A written report is then sent to your referring doctor, who will discuss the findings with you. The turnaround time varies by facility and clinical urgency.</p>
    `,
  },
  'what-is-mri': {
    title: 'What is an MRI Scan?',
    description: 'Understanding MRI — from the magnet to the report — in plain language.',
    tags: ['MRI', 'Patient Guide', 'Imaging Basics'],
    html: `
      <h2>What is MRI?</h2>
      <p>MRI (magnetic resonance imaging) uses a strong magnetic field and radio waves — not X-rays — to produce detailed images of the inside of the body. It is particularly useful for imaging soft tissues, the brain, spinal cord, joints, and pelvic organs.</p>
      <h2>What does the MRI machine feel like?</h2>
      <p>The MRI machine is a large cylindrical magnet. You will lie on a table that slides into the centre of the machine. The scanner produces loud knocking or banging sounds during image acquisition — you will be given earplugs or headphones. Some patients feel mildly claustrophobic; please inform the radiology staff beforehand if this is a concern.</p>
      <h2>How long does an MRI take?</h2>
      <p>MRI scans typically take 20–60 minutes, depending on the body part being examined and the number of sequences required. It is important to remain still throughout the examination, as movement affects image quality.</p>
      <h2>Is MRI safe?</h2>
      <p>MRI does not use ionising radiation and is considered safe for most people. However, the strong magnetic field means that certain implants, devices, and metal objects can be a safety concern. Please inform the radiology team of any implants, previous surgeries, or metal in your body before entering the MRI room.</p>
    `,
  },
  'mri-safety': {
    title: 'MRI Safety: Implants, Pacemakers, and Claustrophobia',
    description: 'Important safety information before your MRI scan.',
    tags: ['MRI', 'Safety', 'Patient Guide'],
    html: `
      <h2>Why is MRI safety screening important?</h2>
      <p>The magnetic field in an MRI scanner is extremely powerful and always active. Certain metallic implants or electronic devices can be affected by this field, potentially causing harm. This is why every patient undergoes a safety screening before entering the MRI room.</p>
      <h2>What implants may prevent an MRI?</h2>
      <p>Certain implants require special consideration or may preclude MRI scanning. These include some cardiac pacemakers and implantable defibrillators (ICD), cochlear implants, certain intracranial aneurysm clips, metallic foreign bodies in the eye, and some implanted nerve stimulators or infusion pumps. Always disclose all implants and previous surgical procedures to the radiology team.</p>
      <h2>Are all pacemakers unsafe for MRI?</h2>
      <p>Not all. There are now MRI-conditional pacemakers that can be scanned under specific conditions. However, this requires prior verification with the cardiology team and careful coordination with the radiology department. Never assume it is safe to enter the MRI room with a pacemaker without explicit clearance from the treating team.</p>
      <h2>What about claustrophobia?</h2>
      <p>If you feel anxious in enclosed spaces, please inform your referring doctor before the scan is booked. There are several options available, including the use of open MRI systems (where available), pre-medication with a mild sedative arranged by your doctor, or simple positioning strategies used by experienced radiographers. Communicating your concern in advance allows the team to plan appropriately.</p>
      <h2>Can pregnant women have an MRI?</h2>
      <p>MRI is generally considered safe during pregnancy, particularly after the first trimester, when there is a specific clinical indication. The decision is made on a case-by-case basis by the treating team. Contrast agents (gadolinium) are generally avoided in pregnancy unless strictly necessary.</p>
    `,
  },
};

export async function generateStaticParams() {
  const slugs = getAllSlugs(FOLDER);
  const fallbackSlugs = Object.keys(fallbackContent);
  const all = [...new Set([...slugs, ...fallbackSlugs])];
  return all.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackContent[params.slug];
  const title = item?.title || fb?.title || 'Patient Guide';
  const description = item?.description || fb?.description || '';
  return { title, description };
}

export default async function PatientArticlePage({ params }: { params: { slug: string } }) {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackContent[params.slug];

  if (!item && !fb) notFound();

  const title = item?.title || fb?.title!;
  const description = item?.description || fb?.description!;
  const tags = item?.tags || fb?.tags || [];
  const html = item?.htmlContent || fb?.html || '';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">For Patients</p>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container-narrow">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'For Patients', href: '/for-patients' }, { label: title }]} />
          {tags.length > 0 && <div style={{ marginBottom: '2rem' }}><TagList tags={tags} variant="teal" /></div>}
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div style={{ marginTop: '2.5rem' }}>
            <DisclaimerBox>
              This guide is for general educational information only. It does not replace the advice of your treating doctor. If you have questions about your specific scan or report, please discuss them with the doctor who referred you.
            </DisclaimerBox>
          </div>
        </div>
      </section>
    </>
  );
}
