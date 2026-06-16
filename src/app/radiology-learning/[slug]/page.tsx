import { getContentBySlug, getAllSlugs } from '@/lib/content';
import { Breadcrumb, CalloutBox, DisclaimerBox, TagList } from '@/components/ui';
import type { Metadata } from 'next';

const FOLDER = 'cases';

const fallbackCases: Record<string, { title: string; html: string; description: string; tags: string[]; category: string }> = {
  'bronchus-cutoff-sign': {
    title: 'Bronchus Cut-off Sign: Infection vs Malignancy on CT Chest',
    description: 'Systematic evaluation of an obstructed bronchus on CT — distinguishing infectious from malignant aetiology.',
    tags: ['CT', 'Chest', 'Lung Cancer', 'Teaching Case'],
    category: 'Chest',
    html: `
      <h2>Teaching Point</h2>
      <p>A bronchus cut-off on CT chest is an important finding that requires systematic evaluation. The abrupt termination of a visible airway can result from an endobronchial lesion, extrinsic compression, or inflammatory obstruction. Distinguishing a malignant from a non-malignant cause has significant clinical implications.</p>

      <h2>What is the bronchus cut-off sign?</h2>
      <p>The bronchus cut-off sign refers to the abrupt cessation of visualisation of a bronchus on CT chest. It indicates obstruction at that level, which may be:</p>
      <ul>
        <li><strong>Endobronchial:</strong> Intraluminal mass, mucous plug, aspirated foreign body</li>
        <li><strong>Mural:</strong> Bronchogenic carcinoma infiltrating the bronchial wall</li>
        <li><strong>Extrinsic:</strong> Lymphadenopathy compressing the bronchus from outside</li>
        <li><strong>Inflammatory:</strong> Bronchial stenosis from prior infection, tuberculosis, or sarcoidosis</li>
      </ul>

      <h2>Features favouring malignancy</h2>
      <ul>
        <li>Abrupt cut-off with an associated soft tissue mass</li>
        <li>Irregular or rat-tail narrowing of the bronchus</li>
        <li>Associated mediastinal or hilar lymphadenopathy</li>
        <li>Post-obstructive consolidation / collapse beyond the level of obstruction</li>
        <li>Peripheral soft tissue density within the collapsed lung (distinguishing tumour from post-obstructive secretions — difficult on CT alone)</li>
        <li>Patient age, smoking history, and clinical context</li>
      </ul>

      <h2>Features favouring infection/inflammation</h2>
      <ul>
        <li>Cut-off at a lobar or segmental level with surrounding consolidation and air bronchograms</li>
        <li>Homogeneous consolidation beyond the obstruction, resolving on follow-up</li>
        <li>History of fever, cough, productive sputum</li>
        <li>Mucous plugging in the context of asthma or allergic bronchopulmonary aspergillosis (ABPA)</li>
        <li>Tapering rather than abrupt cut-off</li>
        <li>No mediastinal lymphadenopathy</li>
      </ul>

      <h2>Reporting approach</h2>
      <ol>
        <li>Identify the level of cut-off and name the bronchus involved</li>
        <li>Describe the morphology of the cut-off — abrupt / tapered / irregular</li>
        <li>Look for an associated endobronchial or peribronchial soft tissue mass</li>
        <li>Assess the lung distal to the obstruction — atelectasis, consolidation, mucous retention</li>
        <li>Evaluate mediastinal and hilar lymph nodes</li>
        <li>Assess for pleural involvement</li>
        <li>Integrate clinical context: age, history, fever, weight loss, smoking</li>
        <li>Recommend bronchoscopy if malignancy cannot be excluded</li>
      </ol>

      <h2>Imaging Pearl</h2>
      <blockquote>
        A homogeneous density beyond a lobar bronchial cut-off with air bronchograms suggests collapse/consolidation from obstruction — typically post-infective. An abrupt cut-off with a visible soft tissue mass, absent air bronchograms, and mediastinal nodes must be reported as suspicious for endobronchial malignancy pending bronchoscopic evaluation.
      </blockquote>

      <h2>Common Pitfall</h2>
      <p>Not performing a systemic review — when you find a bronchial cut-off, always look at the mediastinal window carefully for an associated mass and assess all visible lymph node stations. A "normal" looking consolidation in an elderly smoker with a hilar mass and cut-off bronchus is lung cancer until proven otherwise.</p>
    `,
  },
  'distal-cbd-stricture': {
    title: 'Distal CBD Stricture: Imaging Approach',
    description: 'Structured approach to distal common bile duct stricture on CT and MRCP.',
    tags: ['MRI', 'CT', 'MRCP', 'Hepatobiliary', 'Teaching Case'],
    category: 'Abdomen',
    html: `
      <h2>Teaching Point</h2>
      <p>A distal common bile duct (CBD) stricture is an important imaging finding that must be systematically characterised to guide further management. The differential diagnosis ranges from benign causes (chronic pancreatitis, choledocholithiasis) to malignant (pancreatic head carcinoma, cholangiocarcinoma, ampullary carcinoma).</p>

      <h2>Imaging Approach</h2>
      <p>When a distal CBD stricture is identified on CT or ultrasound, the following features should be systematically assessed:</p>

      <h3>Biliary system</h3>
      <ul>
        <li>Level and length of the stricture</li>
        <li>Degree of CBD dilatation proximal to the stricture</li>
        <li>Intrahepatic biliary dilatation — unilateral or bilateral</li>
        <li>Gallbladder — distended (Courvoisier sign), wall thickening, calculi</li>
        <li>Pancreatic duct — dilated (double duct sign), calibre, abrupt cutoff</li>
      </ul>

      <h3>Pancreatic head assessment</h3>
      <ul>
        <li>Pancreatic head mass: size, attenuation on arterial and venous phase, duct penetrating sign</li>
        <li>Pancreatic duct dilatation — calibre, abrupt cutoff at head</li>
        <li>Parenchymal atrophy upstream of an obstruction</li>
        <li>Vascular involvement: SMA, SMV, portal vein, coeliac axis — abutment vs encasement</li>
      </ul>

      <h3>Features on MRCP</h3>
      <ul>
        <li>Double duct sign (simultaneous CBD and PD dilatation) — high specificity for pancreatic head or periampullary malignancy</li>
        <li>Smooth vs irregular stricture</li>
        <li>Length of stricture — long smooth stricture in chronic pancreatitis vs short irregular in malignancy</li>
        <li>Ampullary assessment</li>
      </ul>

      <h2>Differential Diagnosis Framework</h2>
      <table>
        <thead><tr><th>Feature</th><th>Pancreatic Ca</th><th>Cholangiocarcinoma</th><th>Chronic Pancreatitis</th></tr></thead>
        <tbody>
          <tr><td>Double duct sign</td><td>Classic</td><td>Uncommon</td><td>Can occur</td></tr>
          <tr><td>Stricture morphology</td><td>Short, abrupt</td><td>Long, irregular</td><td>Long, smooth</td></tr>
          <tr><td>Pancreatic mass</td><td>Hypoenhancing</td><td>Absent / wall thickening</td><td>Inflammatory mass</td></tr>
          <tr><td>Calcification</td><td>Absent</td><td>Absent</td><td>Present (parenchymal)</td></tr>
          <tr><td>Vascular involvement</td><td>Common</td><td>Portal vein, hepatic artery</td><td>Rare</td></tr>
        </tbody>
      </table>

      <h2>Reporting Checklist</h2>
      <ol>
        <li>State the level and approximate length of the stricture</li>
        <li>Describe biliary dilatation (intrahepatic, CHD, CBD calibre)</li>
        <li>Describe pancreatic duct: dilated / not dilated / abrupt cutoff level</li>
        <li>Report any pancreatic head mass: size, enhancement pattern</li>
        <li>Vascular assessment: SMA, SMV, portal vein, coeliac axis</li>
        <li>Lymph nodes: peripancreatic, periportal, coeliac, para-aortic</li>
        <li>Liver: metastases / biliary changes</li>
        <li>Peritoneum: ascites, omental nodules</li>
        <li>Comment on resectability if a malignant mass is present</li>
      </ol>
    `,
  },
};

export async function generateStaticParams() {
  const slugs = getAllSlugs(FOLDER);
  const fbSlugs = Object.keys(fallbackCases);
  return [...new Set([...slugs, ...fbSlugs])].map(s => ({ slug: s }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackCases[params.slug];
  return { title: item?.title || fb?.title || 'Teaching Case', description: item?.description || fb?.description || '' };
}

export default async function CasePage({ params }: { params: { slug: string } }) {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackCases[params.slug];

  const title = item?.title || fb?.title || 'Teaching Case';
  const description = item?.description || fb?.description || '';
  const tags = item?.tags || fb?.tags || [];
  const html = item?.htmlContent || fb?.html || '<p>Case content coming soon.</p>';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Radiology Learning · Teaching Case</p>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container-narrow">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Radiology Learning', href: '/radiology-learning' }, { label: title }]} />
          {tags.length > 0 && <div style={{ marginBottom: '2rem' }}><TagList tags={tags} variant="teal" /></div>}
          <CalloutBox title="De-identification notice">
            This teaching case is fully de-identified. No patient-identifiable information is included. This content is for educational purposes only and does not represent clinical advice.
          </CalloutBox>
          <div style={{ marginTop: '2rem' }} className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div style={{ marginTop: '2.5rem' }}>
            <DisclaimerBox>
              Teaching cases are educational tools and do not constitute medical advice. All cases are de-identified in accordance with applicable data protection standards. Clinical decisions should be made by qualified healthcare professionals based on individual patient context.
            </DisclaimerBox>
          </div>
        </div>
      </section>
    </>
  );
}
