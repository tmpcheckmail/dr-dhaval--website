import Link from 'next/link';

/* ===========================
   DisclaimerBox
   =========================== */
export function DisclaimerBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="disclaimer-box" role="note" aria-label="Disclaimer">
      <strong>Important</strong>
      {children}
    </div>
  );
}

/* ===========================
   CalloutBox
   =========================== */
export function CalloutBox({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="callout-box" role="note">
      {title && <strong>{title}</strong>}
      {children}
    </div>
  );
}

/* ===========================
   Breadcrumb
   =========================== */
export interface BreadcrumbItem { label: string; href?: string }
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {i > 0 && <span className="breadcrumb-sep" aria-hidden="true">›</span>}
          {item.href
            ? <Link href={item.href}>{item.label}</Link>
            : <span aria-current="page" style={{ color: 'var(--color-text-mid)' }}>{item.label}</span>
          }
        </span>
      ))}
    </nav>
  );
}

/* ===========================
   TagList
   =========================== */
export function TagList({ tags, variant = 'default' }: { tags: string[]; variant?: 'default' | 'teal' | 'navy' | 'gold' }) {
  const cls = variant === 'teal' ? 'tag tag-teal' : variant === 'navy' ? 'tag tag-navy' : variant === 'gold' ? 'tag tag-gold' : 'tag';
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
      {tags.map(tag => <span key={tag} className={cls}>{tag}</span>)}
    </div>
  );
}

/* ===========================
   ArticleCard
   =========================== */
export interface ArticleCardProps {
  title: string;
  description: string;
  category: string;
  date?: string;
  tags?: string[];
  href: string;
  featured?: boolean;
}

export function ArticleCard({ title, description, category, date, tags, href, featured }: ArticleCardProps) {
  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="tag tag-navy">{category}</span>
        {featured && <span className="tag tag-gold">Featured</span>}
      </div>
      <h3 style={{ fontSize: 'var(--text-lg)', fontFamily: 'var(--font-serif)' }}>
        <Link href={href} style={{ color: 'var(--color-navy)', textDecoration: 'none' }}>
          {title}
        </Link>
      </h3>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 0 }}>{description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        {date && <time style={{ fontSize: '0.76rem', color: 'var(--color-text-light)' }} dateTime={date}>{date}</time>}
        <Link href={href} style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-teal)' }}>
          Read more →
        </Link>
      </div>
    </article>
  );
}

/* ===========================
   TemplateCard
   =========================== */
export interface TemplateCardProps {
  title: string;
  indication: string;
  modality: string;
  href: string;
}

export function TemplateCard({ title, indication, modality, href }: TemplateCardProps) {
  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <span className="tag tag-teal">{modality}</span>
      <h3 style={{ fontSize: 'var(--text-base)', fontFamily: 'var(--font-serif)', fontWeight: 600 }}>
        <Link href={href} style={{ color: 'var(--color-navy)', textDecoration: 'none' }}>{title}</Link>
      </h3>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 0 }}>{indication}</p>
      <Link
        href={href}
        className="btn btn-outline"
        style={{ alignSelf: 'flex-start', marginTop: 'auto', fontSize: '0.75rem', padding: '0.4rem 0.9rem' }}
      >
        View Template
      </Link>
    </article>
  );
}

/* ===========================
   CaseCard
   =========================== */
export interface CaseCardProps {
  title: string;
  description: string;
  modality: string;
  category: string;
  href: string;
}

export function CaseCard({ title, description, modality, category, href }: CaseCardProps) {
  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        <span className="tag tag-teal">{modality}</span>
        <span className="tag">{category}</span>
      </div>
      <h3 style={{ fontSize: 'var(--text-base)', fontFamily: 'var(--font-serif)', fontWeight: 600 }}>
        <Link href={href} style={{ color: 'var(--color-navy)', textDecoration: 'none' }}>{title}</Link>
      </h3>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginBottom: 0, lineHeight: 1.55 }}>{description}</p>
      <Link
        href={href}
        className="btn btn-teal"
        style={{ alignSelf: 'flex-start', marginTop: 'auto', fontSize: '0.75rem', padding: '0.4rem 0.9rem' }}
      >
        View Case →
      </Link>
    </article>
  );
}

/* ===========================
   SectionHeader
   =========================== */
export function SectionHeader({ label, title, subtitle }: { label?: string; title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {label && <span className="section-label">{label}</span>}
      <h2>{title}</h2>
      {subtitle && <p style={{ marginTop: '0.75rem', fontSize: 'var(--text-lg)', color: 'var(--color-text-muted)', maxWidth: '600px', marginBottom: 0 }}>{subtitle}</p>}
    </div>
  );
}
