import { getContentBySlug, getAllSlugs } from '@/lib/content';
import { Breadcrumb, DisclaimerBox, TagList } from '@/components/ui';
import type { Metadata } from 'next';

const FOLDER = 'articles';

const fallbackArticles: Record<string, { title: string; html: string; description: string; tags: string[]; category: string; date: string }> = {
  'why-structured-reporting': {
    title: 'Why Structured Reporting Improves Radiology Communication',
    description: 'How moving from free-text to structured formats benefits referring doctors, patients, and radiologists alike.',
    tags: ['Structured Reporting', 'Communication', 'Radiology Quality'],
    category: 'Structured Reporting',
    date: '2024-09-15',
    html: `
      <p>The radiology report is the primary deliverable of diagnostic imaging. It is the document that clinicians depend on to make treatment decisions, modify ongoing management, and counsel patients. Despite its central importance, the free-text radiology report has long been criticised for variability, inconsistency, and at times, a lack of clinical relevance.</p>

      <p>Structured reporting — the use of standardised, predefined templates to organise radiological findings — offers a practical solution to many of these challenges.</p>

      <h2>The problem with free-text reporting</h2>
      <p>Free-text reporting allows creativity and nuance, but it also introduces significant variability. Two radiologists reporting the same examination may use different terminology, emphasise different findings, structure their reports differently, and arrive at differently worded impressions. This inconsistency creates problems for referring doctors who receive reports from multiple radiologists, for multidisciplinary teams reviewing imaging, and for quality audits.</p>

      <p>Free-text reports are also more prone to omission. Without a systematic checklist, it is possible to overlook a routinely expected element — the mesorectal fascia distance in a rectal cancer MRI, or the neural foraminal assessment in a lumbar spine report. Structured templates make omissions visible.</p>

      <h2>What structured reporting offers</h2>
      <p>A well-designed structured report template provides several advantages:</p>
      <ul>
        <li><strong>Completeness:</strong> Every clinically relevant element is accounted for. Nothing is inadvertently left out.</li>
        <li><strong>Consistency:</strong> Reports from the same department, on similar examinations, follow a predictable format. Referring doctors know where to look for the information they need.</li>
        <li><strong>Comparative value:</strong> When the same template is used over time, serial reports become directly comparable — facilitating treatment response assessment and disease monitoring.</li>
        <li><strong>Actionability:</strong> A structured impression that directly addresses the clinical question — "MRF clear / threatened / involved" rather than a paragraph of prose — is more immediately useful to the surgical team.</li>
        <li><strong>Auditability:</strong> Structured data can be extracted for quality improvement, research, and departmental review far more easily than free text.</li>
      </ul>

      <h2>Practical implementation</h2>
      <p>Structured reporting is most effective when templates are developed collaboratively — with input from radiologists, referring clinicians, and the multidisciplinary teams who use the reports. A template that does not reflect what the clinical team actually needs will not be adopted.</p>

      <p>Templates should be seen as living documents, reviewed periodically against evolving clinical guidelines and staging systems. The rectal cancer MRI template, for instance, should reflect current ESGAR recommendations for mesorectal fascia assessment and extramural vascular invasion reporting.</p>

      <h2>Limitations</h2>
      <p>Structured reporting is not a substitute for radiological expertise. A poorly designed template, used without adequate training, can produce superficially structured but clinically empty reports. The template is a framework — the radiologist's judgment and systematic image review are the substance.</p>

      <p>Not every examination benefits equally from rigid structure. A complex, unusual case may require the interpretive freedom of prose. Structured reporting works best for high-volume, protocol-driven examinations where standardisation is possible and valuable.</p>

      <h2>Conclusion</h2>
      <p>Structured reporting is not a new concept, but its adoption in Indian radiology practice has been uneven. Departments that have implemented thoughtful, clinically relevant templates consistently report improvements in referring doctor satisfaction, report completeness, and multidisciplinary team efficiency. The investment in developing good templates is worthwhile — and the payoff accrues to the entire care team.</p>
    `,
  },
  'ai-in-radiology-workflow': {
    title: 'The Role of AI in Daily Radiology Workflow',
    description: 'A measured look at where AI tools currently add value in diagnostic imaging — and where human judgment remains essential.',
    tags: ['AI in Radiology', 'Workflow', 'Technology'],
    category: 'AI in Radiology',
    date: '2024-11-05',
    html: `
      <p>Few topics generate more enthusiasm — and more scepticism — in contemporary radiology than artificial intelligence. The range of AI applications in diagnostic imaging has expanded rapidly, and it can be difficult to separate substantiated capability from marketing aspiration. A measured evaluation of where AI genuinely adds value in daily radiology practice is more useful than either uncritical enthusiasm or reflexive dismissal.</p>

      <h2>Where AI currently adds value</h2>

      <h3>Worklist prioritisation</h3>
      <p>AI-based triage tools that flag high-priority examinations — suspected intracranial haemorrhage, large vessel occlusion in stroke, aortic dissection, pneumothorax — have demonstrated measurable reductions in time-to-report for critical cases in several real-world implementations. These tools do not replace the radiologist's interpretation; they ensure that the cases requiring urgent attention reach the front of the queue.</p>

      <h3>Measurement and quantification</h3>
      <p>AI tools for automated organ segmentation, lesion measurement, and volumetric assessment are increasingly reliable for structured tasks: liver volume estimation, pulmonary nodule size tracking, bone density estimation, prostate volume calculation. These tools reduce the burden of repetitive measurement and improve reproducibility.</p>

      <h3>Incidental finding flagging</h3>
      <p>Incidental findings — particularly in high-volume CT reporting — are a known source of both missed diagnoses and overcommunication. AI tools trained to detect common incidentalomas (pulmonary nodules, adrenal lesions, renal cysts) can serve as a second reader, drawing attention to findings that might otherwise receive insufficient attention in a pressured reporting environment.</p>

      <h2>Where human judgment remains essential</h2>
      <p>The current generation of AI tools operates best in constrained, well-defined tasks. The interpretive synthesis that defines expert radiology — integrating clinical history, prior imaging, imaging findings across multiple sequences, and probabilistic reasoning to produce a clinically relevant impression — remains firmly in the domain of the trained radiologist.</p>

      <p>Complex cases with atypical presentations, unusual anatomy, or ambiguous findings require the kind of contextual reasoning that current AI systems do not reliably provide. The reporting radiologist who relies on AI output without systematic independent image review is not practising safely.</p>

      <h2>A considered approach</h2>
      <p>The most productive relationship between AI and radiology practice is collaborative. AI tools are best used to handle defined, repeatable tasks — flagging, measuring, prioritising — freeing the radiologist's attention for the interpretive, synthetic, and communicative dimensions of the work that genuinely require expertise.</p>

      <p>Departments considering AI implementation should evaluate tools based on peer-reviewed evidence in comparable patient populations, transparency of the algorithm, integration with existing PACS and RIS systems, and a clear understanding of the tool's failure modes. A tool that performs well on a curated dataset may behave differently in the heterogeneous reality of clinical practice.</p>
    `,
  },
  'reducing-radiology-tat': {
    title: 'Reducing Radiology TAT Without Compromising Quality',
    description: 'Practical strategies for improving turnaround time in a busy radiology department while maintaining diagnostic accuracy.',
    tags: ['Radiology Quality', 'Department Workflow', 'TAT', 'Leadership'],
    category: 'Radiology Quality',
    date: '2024-10-20',
    html: `
      <p>Turnaround time (TAT) — the interval between completion of an imaging examination and delivery of the final report — is one of the most visible metrics of radiology department performance. Prolonged TAT delays clinical decision-making, extends patient stays, increases clinical anxiety, and erodes referring doctor confidence in the radiology department.</p>

      <p>Yet the pressure to reduce TAT can itself become a threat to quality if it is pursued without structural support. Radiologists who rush reports to meet numerical targets are at greater risk of interpretive errors. The goal must be to reduce TAT through system improvements, not through compression of the time available for careful reporting.</p>

      <h2>Understanding TAT components</h2>
      <p>Effective TAT improvement begins with mapping the full workflow. The interval between scan completion and report delivery typically contains several sub-intervals, each of which can be measured and targeted:</p>
      <ul>
        <li>Scan-to-upload time (imaging to PACS availability)</li>
        <li>Upload-to-assign time (PACS availability to radiologist assignment)</li>
        <li>Assign-to-draft time (beginning to end of radiologist reporting)</li>
        <li>Draft-to-sign time (for departments using transcription or voice recognition)</li>
        <li>Sign-to-deliver time (report delivery to referring clinician)</li>
      </ul>
      <p>Mapping which interval accounts for the greatest delay is the prerequisite for targeted improvement. In many departments, the longest delays occur not in radiologist reporting time but in upstream workflow steps — scan upload, PACS allocation, or worklist assignment.</p>

      <h2>Practical strategies</h2>

      <h3>Worklist organisation</h3>
      <p>Prioritised worklists — separating inpatient from outpatient, emergency from elective, and within each category by time of scan completion — ensure that the most time-sensitive examinations are reported first. AI-based urgency flagging can supplement manual prioritisation for critical findings.</p>

      <h3>Template-based reporting</h3>
      <p>Structured reporting templates reduce the cognitive and compositional burden of writing reports. A radiologist using a well-designed template for a lumbar spine MRI or CT chest reports faster than one composing from scratch — without any reduction in completeness. Templates also reduce the need for editing and amendment.</p>

      <h3>Voice recognition</h3>
      <p>Modern speech recognition software, when properly trained to individual voices and integrated with PACS, significantly reduces report turnaround compared to traditional transcription workflows. The time from completion of reporting to finalised report is compressed from hours to minutes.</p>

      <h3>Staffing and scheduling</h3>
      <p>TAT is inevitably affected by the mismatch between scan volume and reporting capacity. High-volume morning scan sessions that outpace morning reporting slots create an end-of-day backlog. Aligning reporting sessions with scanning sessions — and maintaining adequate staffing at peak hours — addresses this structurally.</p>

      <h2>Quality must not be the price of speed</h2>
      <p>TAT metrics are useful, but they are not measures of quality. A report produced quickly but incompletely or inaccurately fails the patient more seriously than a delayed but thorough report. Departments should measure TAT alongside quality metrics — critical finding communication rates, significant finding detection rates, report amendment rates — to ensure that gains in speed do not come at the cost of accuracy.</p>

      <p>The culture of a radiology department matters as much as the systems it implements. Radiologists who feel supported, appropriately resourced, and protected from unrealistic volume pressures produce better work more sustainably. TAT improvement is a system problem — its solution lies in the system, not in pushing individual radiologists harder.</p>
    `,
  },
};

export async function generateStaticParams() {
  const slugs = getAllSlugs(FOLDER);
  const fbSlugs = Object.keys(fallbackArticles);
  return [...new Set([...slugs, ...fbSlugs])].map(s => ({ slug: s }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackArticles[params.slug];
  return { title: item?.title || fb?.title || 'Article', description: item?.description || fb?.description || '' };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const item = await getContentBySlug(FOLDER, params.slug);
  const fb = fallbackArticles[params.slug];

  const title = item?.title || fb?.title || 'Article';
  const description = item?.description || fb?.description || '';
  const tags = item?.tags || fb?.tags || [];
  const category = item?.category || fb?.category || 'Articles';
  const date = item?.date || fb?.date || '';
  const html = item?.htmlContent || fb?.html || '<p>Article content coming soon.</p>';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Articles · {category}</p>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container-narrow">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Articles', href: '/articles' }, { label: title }]} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            {tags.length > 0 && <TagList tags={tags} variant="navy" />}
            {date && <time style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>Published {date}</time>}
          </div>
          <div style={{ marginBottom: '0.5rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
            By <strong>Dr Dhaval Kulkarni</strong> · MBBS, MD Radiodiagnosis
          </div>
          <hr />
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div style={{ marginTop: '2.5rem' }}>
            <DisclaimerBox>
              The views expressed in these articles represent personal professional perspectives and are intended for educational engagement. They do not constitute clinical guidelines or institutional policy. Readers should refer to current evidence-based guidelines and consult appropriate specialists for clinical decisions.
            </DisclaimerBox>
          </div>
        </div>
      </section>
    </>
  );
}
