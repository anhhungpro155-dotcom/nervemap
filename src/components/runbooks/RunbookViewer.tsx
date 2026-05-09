'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '@/components/ui/Button';
import { Printer, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface RunbookViewerProps {
  markdown: string;
}

export function RunbookViewer({ markdown }: RunbookViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Actions */}
      <div className="flex gap-2 no-print">
        <Button variant="secondary" size="sm" onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          In / PDF
        </Button>
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? (
            <Check className="mr-2 h-4 w-4 text-green-600" />
          ) : (
            <Copy className="mr-2 h-4 w-4" />
          )}
          {copied ? 'Đã copy!' : 'Copy Markdown'}
        </Button>
      </div>

      {/* Markdown content */}
      <div className="runbook-content prose prose-sm max-w-none prose-headings:text-slate-900 prose-h1:text-xl prose-h1:font-bold prose-h2:text-lg prose-h2:font-semibold prose-h2:mt-6 prose-p:text-slate-700 prose-strong:text-slate-900 prose-strong:font-semibold prose-table:border prose-table:border-slate-200 prose-th:bg-slate-50 prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2 prose-ol:list-decimal prose-ol:pl-6 prose-li:my-1 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:rounded-lg">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
}
