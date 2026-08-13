'use client';

import { useState, useTransition } from 'react';
import { createJobApplication } from '@/server/actions/applications';
import { ApplicationStatus } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/buttons';

export default function ApplicationForm() {
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ success?: boolean; message?: string }>({});

  // Helper to format today's date for the date input default value (YYYY-MM-DD)
  const todayFormatted = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback({});

    const formData = new FormData(e.currentTarget);
    const companyName = formData.get('companyName') as string;
    const roleTitle = formData.get('roleTitle') as string;
    const jobUrl = formData.get('jobUrl') as string;
    const salaryRange = formData.get('salaryRange') as string;
    const notes = formData.get('notes') as string;
    const followUpDays = parseInt((formData.get('followUpDays') as string) || '7', 10);
    
    // Parse user-selected applied date or fallback to today
    const appliedDateInput = formData.get('appliedDate') as string;
    const appliedDate = appliedDateInput ? new Date(appliedDateInput) : new Date();

    // Calculate target follow-up date based on the selected application date
    const targetFollowUpDate = new Date(appliedDate);
    targetFollowUpDate.setDate(targetFollowUpDate.getDate() + followUpDays);

    startTransition(async () => {
      const res = await createJobApplication({
        companyName,
        roleTitle,
        jobUrl: jobUrl || undefined,
        status: 'APPLIED' as ApplicationStatus,
        appliedDate,
        targetFollowUpDate,
        salaryRange: salaryRange || undefined,
        notes: notes || undefined,
      });

      if (res.success) {
        setFeedback({ success: true, message: 'Job application tracked successfully!' });
        (e.target as HTMLFormElement).reset();
      } else {
        setFeedback({ success: false, message: res.error || 'Something went wrong.' });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Track New Application</h2>

      {feedback.message && (
        <div className={`p-3 rounded-md text-sm ${feedback.success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {feedback.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
          <Input
            type="text"
            name="companyName"
            required
            placeholder="e.g. Stripe"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role Title *</label>
          <Input
            type="text"
            name="roleTitle"
            required
            placeholder="e.g. Senior Frontend Engineer"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Applied Date *</label>
          <input
            type="date"
            name="appliedDate"
            defaultValue={todayFormatted}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up in (Days)</label>
          <input
            type="number"
            name="followUpDays"
            defaultValue={7}
            min={1}
            max={30}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Job Link</label>
          <input
            type="url"
            name="jobUrl"
            placeholder="https://..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range</label>
          <Input
            type="text"
            name="salaryRange"
            placeholder="e.g. $120k - $140k"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          name="notes"
          rows={2}
          placeholder="Key details, tech stack notes, interviewer contacts..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors disabled:opacity-50"
      >
        {isPending ? 'Saving...' : 'Add Application'}
      </Button>
    </form>
  );
}