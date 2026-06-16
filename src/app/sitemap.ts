import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://yourdomain.com'; // REPLACE WITH YOUR DOMAIN

  const staticRoutes = [
    '', '/about', '/for-patients', '/for-doctors',
    '/radiology-learning', '/structured-reporting', '/articles',
    '/contact', '/privacy-policy', '/content-disclaimer',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const dynamicRoutes = [
    // Patient education
    ...['what-is-ct-scan','what-is-mri','why-contrast-is-given','is-ct-radiation-harmful',
        'how-to-prepare-for-ultrasound','why-previous-scans-matter','understanding-radiology-report',
        'what-is-incidental-finding','mri-safety','before-contrast-injection'].map(s => ({
      url: `${baseUrl}/for-patients/${s}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    // Doctor guides
    ...['ct-abdomen-checklist','ct-chest-protocol','oncology-followup-checklist','stroke-imaging-checklist',
        'ct-vs-mri','contrast-precautions-renal','clinical-history-importance','emergency-radiology-communication'].map(s => ({
      url: `${baseUrl}/for-doctors/${s}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    // Templates
    ...['ct-chest-lung-cancer','ct-abdomen-pelvis-malignancy','hrct-thorax-ild','ct-pns',
        'mri-knee','mri-lumbar-spine','mri-pelvis-cervical-cancer','mri-pelvis-rectal-cancer',
        'ct-angiography-aorta','ct-kub','post-op-abdomen-ct','stroke-ct-mri-checklist'].map(s => ({
      url: `${baseUrl}/structured-reporting/${s}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    // Articles
    ...['why-structured-reporting','why-old-scans-matter','reducing-radiology-tat',
        'ai-in-radiology-workflow','critical-findings-communication','clinical-history-in-imaging',
        'scan-quality-collaboration'].map(s => ({
      url: `${baseUrl}/articles/${s}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    // Cases
    ...['bronchus-cutoff-sign','distal-cbd-stricture','oroantral-communication',
        'lung-cancer-staging-checklist','post-op-abdomen-ct-approach'].map(s => ({
      url: `${baseUrl}/radiology-learning/${s}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
