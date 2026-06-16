import { getContentBySlug, getAllSlugs } from '@/lib/content';
import { Breadcrumb, CalloutBox, TagList, DisclaimerBox } from '@/components/ui';
import type { Metadata } from 'next';

const FOLDER = 'doctor-guides';

const fallbackContent: Record<string, { title: string; html: string; description: string; tags: string[] }> = {
  'ct-vs-mri': {
    title: 'When to Choose CT vs MRI',
    description: 'A practical decision framework for selecting the appropriate modality.',
    tags: ['CT', 'MRI', 'Protocols', 'Decision Guide'],
    html: `
      <h2>Overview</h2>
      <p>Selecting between CT and MRI is one of the most common decisions in clinical imaging. The right choice depends on the clinical question, the body region of interest, patient factors, urgency, and local availability. Neither modality is universally superior — each has distinct strengths.</p>

      <h2>When CT is generally preferred</h2>
      <ul>
        <li><strong>Acute emergencies:</strong> Trauma, acute stroke (initial NCCT), suspected pulmonary embolism, aortic dissection — speed and availability make CT the first choice.</li>
        <li><strong>Lung parenchyma:</strong> CT (including HRCT) is the gold standard for interstitial lung disease, pulmonary nodules, and pleural disease. MRI has limited utility in the lung.</li>
        <li><strong>Bone detail:</strong> CT provides superior cortical and trabecular bone detail compared to MRI — preferred for fracture characterisation, osseous tumour matrix, and temporal bone pathology.</li>
        <li><strong>Abdominal solid organs:</strong> CT with contrast is widely used for liver, pancreas, kidneys, and adrenal glands due to speed and spatial resolution.</li>
        <li><strong>Staging oncology (initial):</strong> CT chest-abdomen-pelvis remains the standard for initial staging of most solid organ malignancies.</li>
        <li><strong>Calcification detection:</strong> CT is far superior to MRI for identifying calcifications — renal calculi, biliary calculi, vascular calcification.</li>
      </ul>

      <h2>When MRI is generally preferred</h2>
      <ul>
        <li><strong>Brain:</strong> MRI is the modality of choice for most intracranial pathology — posterior fossa lesions, white matter disease, epilepsy, pituitary, and cranial nerve assessment. DWI is essential for acute ischaemic stroke characterisation.</li>
        <li><strong>Spine:</strong> MRI is the gold standard for cord compression, disc disease, nerve root evaluation, infectious spondylodiscitis, and cord signal change.</li>
        <li><strong>Soft tissue tumours:</strong> MRI provides superior soft tissue contrast for characterising musculoskeletal tumours and distinguishing tumour from oedema.</li>
        <li><strong>Joints:</strong> MRI is preferred for menisci, ligaments, cartilage, and internal joint derangement — particularly the knee, shoulder, and ankle.</li>
        <li><strong>Pelvic organs:</strong> MRI is the standard for staging cervical, endometrial, and rectal cancer due to excellent soft tissue contrast and multiplanar capability.</li>
        <li><strong>Hepatobiliary (MRCP):</strong> MRCP is non-invasive and highly accurate for biliary and pancreatic duct evaluation.</li>
        <li><strong>Radiation-sensitive populations:</strong> MRI avoids ionising radiation, making it preferable in children and pregnancy (after first trimester).</li>
      </ul>

      <h2>Key factors to consider</h2>
      <table>
        <thead><tr><th>Factor</th><th>Favours CT</th><th>Favours MRI</th></tr></thead>
        <tbody>
          <tr><td>Speed</td><td>Faster (minutes)</td><td>Slower (20–60 min)</td></tr>
          <tr><td>Radiation</td><td>Yes (ionising radiation)</td><td>No radiation</td></tr>
          <tr><td>Soft tissue contrast</td><td>Limited</td><td>Excellent</td></tr>
          <tr><td>Bone detail</td><td>Excellent</td><td>Limited (cortex)</td></tr>
          <tr><td>Lung assessment</td><td>Gold standard</td><td>Limited</td></tr>
          <tr><td>Metal implants</td><td>Generally safe</td><td>Safety screening required</td></tr>
          <tr><td>Patient movement/cooperation</td><td>More forgiving</td><td>Requires sustained stillness</td></tr>
          <tr><td>Claustrophobia</td><td>Open gantry, tolerated</td><td>Can be an issue</td></tr>
        </tbody>
      </table>

      <h2>When to call the radiologist directly</h2>
      <p>For complex or unusual presentations, direct communication with the radiology department is always recommended before booking a scan. A brief conversation can prevent an inappropriate investigation and ensure the right protocol is selected the first time.</p>
    `,
  },
  'contrast-precautions-renal': {
    title: 'Contrast Precautions and Renal Function',
    description: 'Guidance on contrast administration, creatinine thresholds, and when to withhold contrast.',
    tags: ['CT', 'Contrast', 'Safety', 'Renal'],
    html: `
      <h2>Iodinated contrast and the kidneys</h2>
      <p>Iodinated contrast media used in CT scans can cause contrast-induced acute kidney injury (CI-AKI) in susceptible patients, particularly those with pre-existing renal impairment, diabetes, dehydration, or the use of nephrotoxic medications.</p>

      <h2>When to check renal function</h2>
      <p>Renal function (serum creatinine / eGFR) should be checked before intravenous contrast in the following groups:</p>
      <ul>
        <li>Patients with known chronic kidney disease (CKD) or single kidney</li>
        <li>Patients with diabetes mellitus (especially on metformin)</li>
        <li>Patients with hypertension, heart failure, or dehydration</li>
        <li>Elderly patients (over 60 years), even without known renal disease</li>
        <li>Patients on nephrotoxic drugs (NSAIDs, aminoglycosides, ciclosporin)</li>
        <li>Any patient with unexplained or recent change in renal function</li>
      </ul>

      <h2>eGFR thresholds — general guidance</h2>
      <table>
        <thead><tr><th>eGFR (mL/min/1.73m²)</th><th>Guidance</th></tr></thead>
        <tbody>
          <tr><td>≥ 45</td><td>Contrast generally safe; no special precautions for most patients</td></tr>
          <tr><td>30–44</td><td>Contrast can be used; consider hydration; discuss risk-benefit</td></tr>
          <tr><td>15–29</td><td>Use with caution; enhanced monitoring; discuss with nephrology if time permits</td></tr>
          <tr><td>&lt; 15 or on dialysis</td><td>Contrast risk vs benefit to be carefully assessed; nephrology involvement recommended</td></tr>
        </tbody>
      </table>
      <p style="font-size:0.85rem;color:#6E6E73;margin-top:0.5rem;">Note: These thresholds are general guidelines. Local protocols and the European Society of Urogenital Radiology (ESUR) guidelines should be followed. Individual clinical circumstances always take precedence.</p>

      <h2>Metformin</h2>
      <p>Metformin should be withheld for 48 hours after iodinated contrast in patients with eGFR less than 45 mL/min/1.73m². In patients with normal renal function receiving contrast for non-emergency indications, the risk of metformin-associated lactic acidosis is very low. Local protocols should be consulted.</p>

      <h2>Gadolinium contrast (MRI) and the kidneys</h2>
      <p>Gadolinium-based contrast agents (GBCAs) are generally safer for the kidneys than iodinated CT contrast. However, in patients with severe renal impairment (eGFR &lt; 30), certain older linear GBCAs carry a risk of nephrogenic systemic fibrosis (NSF). Macrocyclic agents have a much lower NSF risk and are preferred. Always inform the radiology department of renal function before an MRI contrast injection is planned.</p>

      <h2>What to include in the imaging request</h2>
      <p>Always include the most recent creatinine or eGFR, and any relevant history (CKD, diabetes, single kidney, nephrotoxic medications) in the imaging request when contrast is anticipated. This allows the radiology team to plan the examination safely and discuss any concerns before the patient arrives.</p>
    `,
  },
  'clinical-history-importance': {
    title: 'How Good Clinical History Improves Radiology Reporting',
    description: 'Why detailed clinical information transforms the quality of radiology reports.',
    tags: ['Communication', 'Reporting Quality', 'Best Practice'],
    html: `
      <h2>Why clinical history matters in radiology</h2>
      <p>A radiology report is not generated in isolation. The quality and clinical relevance of a radiological interpretation depends significantly on the information provided by the referring clinician. An imaging request that includes a specific clinical question, relevant history, and pertinent prior investigations enables a far more targeted and useful report.</p>

      <h2>What happens when clinical history is absent?</h2>
      <p>Without adequate history, a radiologist must report findings in isolation, without the ability to contextualise them appropriately. This can lead to:</p>
      <ul>
        <li>Unnecessary emphasis on incidental or clinically irrelevant findings</li>
        <li>Under-reporting of findings that would be significant given the clinical context</li>
        <li>Inability to comment on disease progression, response to treatment, or procedural change</li>
        <li>Reports that answer the wrong clinical question</li>
        <li>Increased callbacks and re-reporting requests</li>
      </ul>

      <h2>What to include in an imaging request</h2>
      <ul>
        <li><strong>The specific clinical question:</strong> What do you need the scan to answer? ("Rule out PE" is more useful than "Breathlessness".)</li>
        <li><strong>Relevant diagnosis:</strong> Known malignancy (type, treatment history), recent surgery, inflammatory or infective conditions.</li>
        <li><strong>Duration and nature of symptoms:</strong> Acute vs chronic; localised vs diffuse.</li>
        <li><strong>Previous imaging:</strong> When and where was the last relevant scan? Include report or images where possible.</li>
        <li><strong>Recent procedures or interventions:</strong> Surgical sites, drains, catheter placements, biopsies.</li>
        <li><strong>Relevant blood tests:</strong> Tumour markers, inflammatory markers, renal function (especially for contrast).</li>
      </ul>

      <h2>A practical example</h2>
      <p><strong>Inadequate request:</strong> "CT abdomen. Abdominal pain."</p>
      <p><strong>Better request:</strong> "CT abdomen and pelvis with contrast. 58-year-old male with known sigmoid colon adenocarcinoma (Dukes C, diagnosed 6 months ago, on FOLFOX chemotherapy). Recent increase in abdominal pain. Previous CT 3 months ago at KIMS — comparison needed. eGFR 72. Query disease progression or complication."</p>
      <p>The second request allows the radiologist to use the appropriate protocol, request prior imaging for comparison, answer a specific question, and provide a clinically contextualised report.</p>
    `,
  },
};

export async function generateStaticParams() {
  const slugs = getAllSlugs(FOLDER);
  const fallbackSlugs = Object.keys(fallbackContent);
  return [...new Set([...slugs, ...fallbackSlugs])].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackContent[params.slug];
  return { title: item?.title || fb?.title || 'Doctor Guide', description: item?.description || fb?.description || '' };
}

export default async function DoctorGuidePage({ params }: { params: { slug: string } }) {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackContent[params.slug];
  const title = item?.title || fb?.title || 'Guide';
  const description = item?.description || fb?.description || '';
  const tags = item?.tags || fb?.tags || [];
  const html = item?.htmlContent || fb?.html || '<p>Content coming soon.</p>';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">For Referring Doctors</p>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container-narrow">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'For Doctors', href: '/for-doctors' }, { label: title }]} />
          {tags.length > 0 && <div style={{ marginBottom: '2rem' }}><TagList tags={tags} variant="teal" /></div>}
          <CalloutBox title="For Clinicians">
            This guide is intended for qualified healthcare professionals. Protocol selection and clinical decisions should always involve direct communication with the radiology team when there is any uncertainty.
          </CalloutBox>
          <div style={{ marginTop: '2rem' }} className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div style={{ marginTop: '2.5rem' }}>
            <DisclaimerBox>
              These guides are for professional reference purposes only. All clinical decisions should be made in the context of the individual patient, current evidence, and local institutional protocols. When in doubt, contact the radiology department directly.
            </DisclaimerBox>
          </div>
        </div>
      </section>
    </>
  );
}
