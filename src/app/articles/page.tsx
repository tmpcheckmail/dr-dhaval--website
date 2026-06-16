import type { Metadata } from 'next';
import ArticlesClient from './ArticlesClient';

export const metadata: Metadata = {
  title: 'Articles – Radiology Practice, Workflow, and Education',
  description: 'Articles on structured reporting, AI in radiology, department workflow, TAT improvement, oncology imaging, and resident education by Dr Dhaval Kulkarni.',
};

export default function ArticlesPage() {
  return <ArticlesClient />;
}
