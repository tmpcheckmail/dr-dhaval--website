import { getContentBySlug, getAllSlugs } from '@/lib/content';
import { Breadcrumb, CalloutBox, DisclaimerBox, TagList } from '@/components/ui';
import type { Metadata } from 'next';

const FOLDER = 'reporting-templates';

const fallbackTemplates: Record<string, { title: string; modality: string; html: string; description: string }> = {
  'mri-lumbar-spine': {
    title: 'MRI Lumbar Spine',
    modality: 'MRI',
    description: 'Structured reporting template for MRI lumbar spine — disc disease, canal stenosis, nerve root compression.',
    html: `
      <h2>Indication</h2>
      <p>Lower back pain, radiculopathy, suspected disc prolapse, canal stenosis, spondylolisthesis, post-surgical assessment, or myelopathy evaluation.</p>

      <h2>Technique</h2>
      <p>Standard MRI lumbar spine protocol including sagittal T1W, sagittal T2W, axial T2W at disc levels, and STIR or fat-saturated sequences as appropriate. Contrast sequences added if infection, tumour, or post-operative assessment is indicated.</p>

      <h2>Structured Report Format</h2>

      <h3>Vertebral Body Assessment (L1–S1)</h3>
      <ul class="checklist">
        <li>Height, alignment, and signal of each vertebral body</li>
        <li>Marrow signal — normal / focal / diffuse abnormality</li>
        <li>Schmorl nodes — note level if present</li>
        <li>Endplate changes — Modic type I / II / III at each level</li>
        <li>Fractures — acute / chronic / vertebra plana</li>
        <li>Spondylolysis — assess pars interarticularis on axial cuts</li>
        <li>Spondylolisthesis — grade and level if present</li>
      </ul>

      <h3>Disc Assessment (L1/2 to L5/S1 and L5/S1 separately)</h3>
      <ul class="checklist">
        <li>Disc height — preserved / reduced / collapsed</li>
        <li>Disc signal — normal / desiccated (Pfirrmann grade if useful)</li>
        <li>Disc contour — normal / bulge / protrusion / extrusion / sequestration</li>
        <li>Location of disc pathology — central / paracentral / foraminal / far lateral</li>
        <li>AP diameter of spinal canal and thecal sac compression</li>
      </ul>

      <h3>Neural Foramina (bilateral, each level)</h3>
      <ul class="checklist">
        <li>Foraminal dimensions — patent / narrowed / obliterated</li>
        <li>Nerve root impingement — present / absent; which root</li>
        <li>Cause of foraminal narrowing — disc / osteophyte / facet / ligamentum flavum hypertrophy</li>
      </ul>

      <h3>Spinal Canal and Thecal Sac</h3>
      <ul class="checklist">
        <li>Central canal dimensions — adequate / mildly / moderately / severely narrowed</li>
        <li>Cauda equina appearance</li>
        <li>Conus medullaris — level and signal</li>
        <li>Epidural fat — preserved / reduced</li>
        <li>Epidural space — any mass / collection / enhancement</li>
      </ul>

      <h3>Posterior Elements</h3>
      <ul class="checklist">
        <li>Facet joints — normal / degenerative / effusion / erosion</li>
        <li>Ligamentum flavum — thickness and any hypertrophy</li>
        <li>Posterior arch — intact / defect</li>
        <li>Paraspinal muscles — atrophy / infiltration / signal abnormality</li>
      </ul>

      <h3>Incidental and Adjacent Findings</h3>
      <ul class="checklist">
        <li>Sacrum and coccyx visualised</li>
        <li>Visualised abdominal and pelvic organs</li>
        <li>Aorta and iliac vessels</li>
        <li>Lymph nodes</li>
      </ul>

      <h2>Impression Format</h2>
      <ol>
        <li><strong>Most significant finding first</strong> — the primary pathology addressing the clinical question</li>
        <li>Level-by-level summary of significant disc and neural findings</li>
        <li>Canal and foraminal stenosis severity</li>
        <li>Any additional significant incidental findings</li>
        <li>Comparison with prior imaging if available</li>
        <li>Recommendation if clinically appropriate (e.g., "Correlation with clinical findings and neurological examination recommended")</li>
      </ol>

      <h2>Sample Structured Impression</h2>
      <blockquote>
        <p>1. L4/5: Broad-based disc protrusion with moderate central canal stenosis and bilateral foraminal narrowing — greater on the left, with probable compression of the left L4 nerve root.<br/>
        2. L5/S1: Disc desiccation with reduction in disc height; mild right paracentral protrusion; no significant canal or foraminal compromise.<br/>
        3. L1–L4: Mild multi-level degenerative disc disease; no significant canal or foraminal stenosis at these levels.<br/>
        4. Modic type II end-plate changes at L4/5 consistent with chronic degenerative change.<br/>
        5. Conus medullaris at L1/2 level with normal signal. No intrinsic cord abnormality.<br/>
        6. No acute fracture, destructive lesion, or collection identified.</p>
      </blockquote>

      <h2>Common Reporting Pitfalls</h2>
      <ul>
        <li>Failing to comment on the conus medullaris and its level — essential in every lumbar spine MRI</li>
        <li>Not distinguishing a disc protrusion from an extrusion — the distinction has surgical relevance</li>
        <li>Missing a far lateral disc that is best seen on axial cuts</li>
        <li>Overlooking Modic changes — these correlate with clinical symptoms and should be reported</li>
        <li>Calling "stenosis" without specifying severity — mild, moderate, and severe have different clinical implications</li>
        <li>Not assessing both the central canal and the neural foramina at each level</li>
        <li>Missing incidental abdominal aortic aneurysm or pelvic pathology on lower lumbar axial cuts</li>
      </ul>
    `,
  },
  'mri-pelvis-rectal-cancer': {
    title: 'MRI Pelvis – Rectal Cancer Staging',
    modality: 'MRI',
    description: 'Structured reporting template for MRI rectal cancer staging — T-stage, mesorectal fascia, nodal status, EMVI.',
    html: `
      <h2>Indication</h2>
      <p>Primary staging of rectal adenocarcinoma, restaging after neoadjuvant chemoradiotherapy (nCRT), assessment of mesorectal fascia (MRF) involvement, and extramural vascular invasion (EMVI).</p>

      <h2>Technique</h2>
      <p>High-resolution MRI pelvis: axial T2W through the rectum (perpendicular to tumour), sagittal T2W, coronal T2W, DWI, and post-contrast T1 fat-saturated sequences. Small FOV, thin slices (3mm) essential for MRF and T-stage assessment.</p>

      <h2>Structured Report Format</h2>

      <h3>Tumour Characterisation</h3>
      <ul class="checklist">
        <li>Location: distance from anal verge (cm), level relative to peritoneal reflection (above / at / below)</li>
        <li>Clock position and circumferential extent</li>
        <li>Longitudinal extent (craniocaudal length in cm)</li>
        <li>Tumour signal characteristics on T2W</li>
        <li>DWI restriction: present / absent; ADC value if measured</li>
        <li>Mucinous component: absent / present (>50% mucinous = mucinous adenocarcinoma)</li>
      </ul>

      <h3>T-Stage Assessment</h3>
      <ul class="checklist">
        <li>Muscular propria integrity: intact / breached</li>
        <li>Depth of extramural spread (mm beyond muscularis propria if T3)</li>
        <li>T2: confined within muscularis propria</li>
        <li>T3: beyond muscularis propria into perirectal fat — subdivide T3a (&lt;1mm), T3b (1–5mm), T3c (5–15mm), T3d (&gt;15mm)</li>
        <li>T4a: invasion of peritoneum / peritoneal reflection</li>
        <li>T4b: invasion of adjacent organs (prostate, seminal vesicles, vagina, bladder, pelvic side wall)</li>
      </ul>

      <h3>Mesorectal Fascia (MRF)</h3>
      <ul class="checklist">
        <li>MRF clearly delineated: yes / no</li>
        <li>Minimum tumour-MRF distance (mm)</li>
        <li>MRF status: Clear (&gt;1mm) / Threatened (≤1mm) / Involved (tumour contacts or breaches MRF)</li>
        <li>Location of MRF threatened/involved: clock position</li>
      </ul>

      <h3>Extramural Vascular Invasion (EMVI)</h3>
      <ul class="checklist">
        <li>EMVI present / absent / indeterminate</li>
        <li>If present: vessel involved, location, and extent</li>
      </ul>

      <h3>Nodal Assessment</h3>
      <ul class="checklist">
        <li>Mesorectal nodes: number, size, border characteristics (smooth / irregular), signal (homogeneous / heterogeneous)</li>
        <li>Lateral pelvic nodes: obturator / iliac — size, morphology, laterality</li>
        <li>Node classification: N0 / N1 (1–3 nodes) / N2 (4+ nodes)</li>
        <li>Suspicious nodes: morphological criteria — irregular border, mixed signal, round shape</li>
      </ul>

      <h3>Adjacent Structure Assessment</h3>
      <ul class="checklist">
        <li>Sphincter complex: internal and external sphincter integrity — relevant for low rectal tumours and surgical planning</li>
        <li>Levator ani: involvement present / absent</li>
        <li>Bladder, prostate/seminal vesicles or uterus/vagina: adjacent relationship, any invasion</li>
        <li>Pelvic side wall: any involvement</li>
        <li>Sacrum: anterior sacral fascia, any bone invasion</li>
      </ul>

      <h2>Impression Format</h2>
      <ol>
        <li>Location, size, and extent of tumour</li>
        <li>T-stage with depth of extramural spread (mm)</li>
        <li>MRF status (clear / threatened / involved) with minimum distance</li>
        <li>EMVI status</li>
        <li>N-stage and nodal status (mesorectal and lateral pelvic)</li>
        <li>Any adjacent organ involvement</li>
        <li>Summary staging: mrT_N_M_ (state M0/Mx based on available information)</li>
        <li>Comparison with prior imaging (post-nCRT cases)</li>
      </ol>

      <h2>Common Reporting Pitfalls</h2>
      <ul>
        <li>Not measuring minimum tumour-MRF distance — the most important number in a rectal cancer staging report</li>
        <li>Confusing T2 signal (tumour) with desmoplastic reaction — overestimates T-stage</li>
        <li>Missing mucinous carcinoma characteristics — changes staging and treatment approach</li>
        <li>Not assessing lateral pelvic lymph nodes in low rectal cancers — these are potential sites of residual disease</li>
        <li>Failing to report sphincter complex integrity for low rectal tumours — directly affects surgical planning</li>
        <li>Overlooking EMVI, which is associated with systemic recurrence risk</li>
      </ul>
    `,
  },
  'ct-chest-lung-cancer': {
    title: 'CT Chest – Lung Cancer Staging',
    modality: 'CT',
    description: 'Structured reporting template for CT chest lung cancer staging — primary tumour, nodes, metastases.',
    html: `
      <h2>Indication</h2>
      <p>Initial staging of known or suspected lung carcinoma, restaging after treatment, or follow-up for treatment response.</p>

      <h2>Technique</h2>
      <p>CT chest with contrast (venous phase) as a minimum for staging. Consider CT chest-abdomen-pelvis for complete staging. If pulmonary nodule characterisation is the primary question, HRCT without contrast may be added.</p>

      <h2>Structured Report Format</h2>

      <h3>Primary Tumour (T-stage)</h3>
      <ul class="checklist">
        <li>Location: lobe, segment, central vs peripheral</li>
        <li>Tumour size: maximum dimension in three planes (cm) — use lung window for solid component</li>
        <li>Solid vs part-solid vs ground-glass attenuation</li>
        <li>Morphology: spiculated / lobulated / smooth</li>
        <li>Relationship to pleura: visceral pleural invasion (VPI) present / absent</li>
        <li>Relationship to chest wall: abutting / invading — rib / intercostal muscle involvement</li>
        <li>Main bronchus involvement: distance from carina (cm)</li>
        <li>Mediastinal involvement: pericardium / great vessels / oesophagus / trachea / carina</li>
        <li>Phrenic nerve: involvement (causing hemidiaphragm elevation)</li>
        <li>Atelectasis or obstructive pneumonia: lobe / segment</li>
        <li>Tumour in same lobe / ipsilateral different lobe / contralateral lobe: note separately</li>
        <li>T-stage: T1a (&le;1cm) / T1b (1–2cm) / T1c (2–3cm) / T2a (3–4cm) / T2b (4–5cm) / T3 (5–7cm or invasion) / T4</li>
      </ul>

      <h3>Regional Nodes (N-stage)</h3>
      <ul class="checklist">
        <li>Ipsilateral peribronchial / hilar nodes (N1): size, morphology</li>
        <li>Subcarinal nodes: size (short axis cm), morphology</li>
        <li>Ipsilateral mediastinal nodes (N2): station, size, morphology</li>
        <li>Contralateral mediastinal / hilar / supraclavicular nodes (N3)</li>
        <li>Short-axis threshold for malignant nodes: ≥1cm (though morphology is also important)</li>
        <li>N-stage: N0 / N1 / N2 / N3</li>
      </ul>

      <h3>Metastases (M-stage)</h3>
      <ul class="checklist">
        <li>Contralateral lung nodules: number, size, distribution</li>
        <li>Pleural: effusion (laterality, size) / nodular thickening / pleural dissemination</li>
        <li>Pericardium: effusion / thickening</li>
        <li>Liver: focal lesions — characterised if possible</li>
        <li>Adrenal glands: bilateral assessment — adenoma vs metastasis (size, density, washout characteristics)</li>
        <li>Bones (imaged): lytic / sclerotic lesions</li>
        <li>Other organs within field of view</li>
        <li>M-stage: M0 / M1a (pleural/pericardial dissemination or contralateral lung) / M1b (single extrathoracic) / M1c (multiple extrathoracic)</li>
      </ul>

      <h3>Additional Chest Findings</h3>
      <ul class="checklist">
        <li>Emphysema: type and distribution</li>
        <li>Other pulmonary nodules: size, location, characterisation per Fleischner criteria</li>
        <li>Airways: bronchiectasis, mucous plugging</li>
        <li>Cardiovascular: coronary calcification, cardiac size, aortic calibre</li>
      </ul>

      <h2>Impression Format</h2>
      <ol>
        <li>Primary tumour: location, size, characteristics</li>
        <li>T-stage with justification</li>
        <li>N-stage with node stations involved</li>
        <li>M-stage with sites of metastatic disease</li>
        <li>Overall TNM stage</li>
        <li>Additional significant findings</li>
        <li>Comparison with prior imaging</li>
      </ol>

      <h2>Common Reporting Pitfalls</h2>
      <ul>
        <li>Not measuring the solid component separately in part-solid nodules — the solid component determines T-stage</li>
        <li>Calling all enlarged mediastinal nodes "malignant" — morphology matters as much as size</li>
        <li>Missing adrenal metastases — always review both adrenal glands systematically</li>
        <li>Not reporting the distance from the carina for central tumours — determines surgical resectability</li>
        <li>Overlooking contralateral lung nodules that change M-stage</li>
        <li>Failing to comment on visceral pleural invasion — changes T1 to T2</li>
      </ul>
    `,
  },
};

export async function generateStaticParams() {
  const slugs = getAllSlugs(FOLDER);
  const fbSlugs = Object.keys(fallbackTemplates);
  return [...new Set([...slugs, ...fbSlugs])].map(s => ({ slug: s }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackTemplates[params.slug];
  return {
    title: item?.title || fb?.title || 'Reporting Template',
    description: item?.description || fb?.description || '',
  };
}

export default async function ReportingTemplatePage({ params }: { params: { slug: string } }) {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackTemplates[params.slug];

  const title = item?.title || fb?.title || 'Template';
  const description = item?.description || fb?.description || '';
  const modality = item?.tags?.[0] || fb?.modality || 'Imaging';
  const html = item?.htmlContent || fb?.html || '<p>Template content coming soon.</p>';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Structured Reporting Template</p>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container-narrow">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Structured Reporting', href: '/structured-reporting' }, { label: title }]} />
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="tag tag-teal">{modality}</span>
            <span className="tag tag-navy" style={{ marginLeft: '0.5rem' }}>Reporting Template</span>
          </div>
          <CalloutBox title="How to use this template">
            This template provides a systematic framework for reporting. Adapt each section to the clinical context and patient-specific findings. Not every checklist item will be relevant to every patient. This template does not replace clinical judgment or departmental protocols.
          </CalloutBox>
          <div style={{ marginTop: '2rem' }} className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div style={{ marginTop: '2.5rem' }}>
            <DisclaimerBox>
              Reporting templates are educational frameworks. All radiology reports must be generated by qualified radiologists based on direct image interpretation and full clinical context. These templates do not replace institutional protocols or individual radiologist judgment.
            </DisclaimerBox>
          </div>
        </div>
      </section>
    </>
  );
}
