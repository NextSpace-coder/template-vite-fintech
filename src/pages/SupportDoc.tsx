import { useMemo } from 'react';
import { useParams } from 'react-router-dom';

const docs: Record<string, { title: string; content: string }> = {
  'welcome/installation': { title: 'Installation', content: 'This is a placeholder for the documentation content.' },
};

export default function SupportDoc() {
  const params = useParams();
  const key = useMemo(() => `${params.topic}/${params.slug}`, [params.topic, params.slug]);
  const doc = docs[key] ?? { title: 'Document', content: 'Content coming soon.' };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="h3 mb-4">{doc.title}</h1>
      <p className="text-slate-600">{doc.content}</p>
    </div>
  );
}
