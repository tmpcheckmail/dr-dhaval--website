import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

const contentRoot = path.join(process.cwd(), 'content');

export interface ContentItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  author: string;
  tags: string[];
  disclaimer: string;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  content?: string;
  htmlContent?: string;
}

function getDir(folder: string) {
  return path.join(contentRoot, folder);
}

export function getAllContent(folder: string): ContentItem[] {
  const dir = getDir(folder);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md') || f.endsWith('.mdx'));
  return files.map(file => {
    const slug = file.replace(/\.mdx?$/, '');
    const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
    const { data } = matter(raw);
    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      category: data.category || 'General',
      date: data.date || '',
      author: data.author || 'Dr Dhaval Kulkarni',
      tags: data.tags || [],
      disclaimer: data.disclaimer || '',
      featured: data.featured || false,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
    };
  }).sort((a, b) => (b.date > a.date ? 1 : -1));
}

export async function getContentBySlug(folder: string, slug: string): Promise<ContentItem | null> {
  const dir = getDir(folder);
  const extensions = ['.md', '.mdx'];
  let filePath = '';

  for (const ext of extensions) {
    const candidate = path.join(dir, slug + ext);
    if (fs.existsSync(candidate)) { filePath = candidate; break; }
  }

  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);

  const processed = await remark().use(remarkHtml).process(content);
  const htmlContent = processed.toString();

  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    category: data.category || 'General',
    date: data.date || '',
    author: data.author || 'Dr Dhaval Kulkarni',
    tags: data.tags || [],
    disclaimer: data.disclaimer || '',
    featured: data.featured || false,
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    content,
    htmlContent,
  };
}

export function getAllSlugs(folder: string): string[] {
  const dir = getDir(folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
    .map(f => f.replace(/\.mdx?$/, ''));
}
