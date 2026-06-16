'use client';
import { useState } from 'react';
import Link from 'next/link';

const articles = [
  { title: 'Why Structured Reporting Improves Radiology Communication', desc: 'How moving from free-text to structured formats benefits referring doctors, patients, and radiologists alike.', category: 'Structured Reporting', slug: 'why-structured-reporting', date: '2024-09-15', featured: true },
  { title: 'Why Old Scans Are Important in Radiology Reporting', desc: 'The value of prior imaging in interpretation — how comparison changes diagnostic confidence and clinical relevance.', category: 'Radiology Quality', slug: 'why-old-scans-matter', date: '2024-10-01', featured: false },
  { title: 'Reducing Radiology TAT Without Compromising Quality', desc: 'Practical strategies for improving turnaround time in a busy radiology department while maintaining diagnostic accuracy.', category: 'Radiology Quality', slug: 'reducing-radiology-tat', date: '2024-10-20', featured: true },
  { title: 'The Role of AI in Daily Radiology Workflow', desc: 'A measured look at where AI tools currently add value in diagnostic imaging — and where human judgment remains essential.', category: 'AI in Radiology', slug: 'ai-in-radiology-workflow', date: '2024-11-05', featured: false },
  { title: 'Communication of Critical Findings in Radiology', desc: 'Why and how radiologists should communicate urgent findings — the principles, the pathway, and the documentation.', category: 'Radiology Quality', slug: 'critical-findings-communication', date: '2024-11-18', featured: false },
  { title: 'The Importance of Clinical History in Imaging Requests', desc: 'Why detailed clinical information transforms the quality of radiology reports — and what referring doctors should include.', category: 'Department Workflow', slug: 'clinical-history-in-imaging', date: '2024-12-02', featured: false },
  { title: 'How Radiologists and Technicians Can Improve Scan Quality Together', desc: 'The shared responsibility for image quality between radiologists and radiographers — a collaborative framework.', category: 'Department Workflow', slug: 'scan-quality-collaboration', date: '2024-12-15', featured: false },
];

const categories = ['All', ...Array.from(new Set(articles.map(a => a.category)))];

export default function ArticlesPageClient() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = articles.filter(a => {
    const matchCat = activeCategory === 'All' || a.category === activeCategory;
    const matchSearch = search === '' || a.title.toLowerCase().includes(search.toLowerCase()) || a.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero-label">Articles</p>
          <h1>Writings on radiology practice</h1>
          <p>Perspectives on structured reporting, department workflow, AI in radiology, imaging quality, and resident education.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search + Filter */}
          <div style={{ marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label htmlFor="search-articles">Search articles</label>
              <input
                id="search-articles"
                type="text"
                placeholder="Search by keyword..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ maxWidth: '400px', marginTop: '0.35rem' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.4rem 1rem',
                    borderRadius: '20px',
                    border: '1px solid var(--color-border)',
                    background: activeCategory === cat ? 'var(--color-navy)' : 'var(--color-surface)',
                    color: activeCategory === cat ? 'white' : 'var(--color-text-mid)',
                    cursor: 'pointer',
                    fontSize: 'var(--text-sm)',
                    fontWeight: activeCategory === cat ? 600 : 400,
                    transition: 'all 0.15s',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)' }}>No articles match your search.</p>
          ) : (
            <div className="grid-3">
              {filtered.map(a => (
                <article key={a.slug} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span className="tag tag-navy">{a.category}</span>
                    {a.featured && <span className="tag tag-gold">Featured</span>}
                  </div>
                  <h3 style={{ fontSize: 'var(--text-lg)', fontFamily: 'var(--font-serif)' }}>
                    <Link href={`/articles/${a.slug}`} style={{ color: 'var(--color-navy)', textDecoration: 'none' }}>{a.title}</Link>
                  </h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 0, flexGrow: 1 }}>{a.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <time style={{ fontSize: '0.76rem', color: 'var(--color-text-light)' }}>{a.date}</time>
                    <Link href={`/articles/${a.slug}`} style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-teal)' }}>Read more →</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
