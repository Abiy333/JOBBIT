'use client';

import { useState } from 'react';
import { JobApplication } from '@/types';

interface FollowUpModalProps {
  application: JobApplication | null;
  onClose: () => void;
}

export default function FollowUpModal({ application, onClose }: FollowUpModalProps) {
  const [copied, setCopied] = useState(false);

  if (!application) return null;

  const formattedDate = new Date(application.appliedDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  // Pre-configured outreach template customized with application context
  const messageTemplate = `Hi [Hiring Manager / Recruiter Name],

I hope you're having a great week! 

I submitted an application for the ${application.roleTitle} role at ${application.companyName} back on ${formattedDate} and wanted to briefly check in. 

I remain very interested in the team's work and would love to connect if you are still looking for candidates. Please let me know if there are any additional materials I can provide!

Best regards,
[Your Name]`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full p-6 shadow-xl space-y-4 relative">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="text-lg font-semibold text-gray-900">
            Follow-Up Draft: <span className="text-blue-600">{application.companyName}</span>
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 font-bold text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <p className="text-xs text-gray-500">
          Role: <span className="font-medium text-gray-700">{application.roleTitle}</span>
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-md p-3">
          <textarea
            readOnly
            rows={9}
            value={messageTemplate}
            className="w-full bg-transparent text-sm text-gray-800 focus:outline-none resize-none font-sans"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            Close
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-md transition-colors"
          >
            {copied ? 'Copied to Clipboard!' : 'Copy Template'}
          </button>
        </div>
      </div>
    </div>
  );
}