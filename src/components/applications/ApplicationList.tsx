'use client';

import { useState } from 'react';
import { JobApplication, ApplicationStatus } from '@/types';
import FollowUpModal from '@/components/follow-ups/FollowUpModal';
import { updateApplicationStatus } from '@/server/actions/applications';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/buttons';

interface ApplicationListProps {
  initialApplications: JobApplication[];
}

export default function ApplicationList({ initialApplications }: ApplicationListProps) {
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);

  const handleStatusChange = async (id: string, newStatus: ApplicationStatus) => {
    await updateApplicationStatus(id, newStatus);
  };

  if (initialApplications.length === 0) {
    return <p className="text-gray-500 text-sm italic">No applications tracked yet. Fill out the form above to get started!</p>;
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b text-gray-500 font-medium">
              <th className="py-2 px-3">Company</th>
              <th className="py-2 px-3">Role</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Applied Date</th>
              <th className="py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {initialApplications.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50">
                <td className="py-3 px-3 font-semibold text-gray-900">{app.companyName}</td>
                <td className="py-3 px-3 text-gray-700">{app.roleTitle}</td>
                <td className="py-3 px-3">
                  <Select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value as ApplicationStatus)}
                    className="border border-gray-300 text-xs rounded px-2 py-1 bg-white font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="APPLIED">APPLIED</option>
                    <option value="SCREENING">SCREENING</option>
                    <option value="INTERVIEWING">INTERVIEWING</option>
                    <option value="OFFER">OFFER</option>
                    <option value="REJECTED">REJECTED</option>
                  </Select>
                </td>
                <td className="py-3 px-3 text-gray-500">
                  {new Date(app.appliedDate).toLocaleDateString()}
                </td>
                <td className="py-3 px-3">
                  <Button
                    onClick={() => setSelectedApp(app)}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium px-2.5 py-1.5 rounded transition-colors"
                  >
                    Draft Follow-up
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FollowUpModal
        application={selectedApp}
        onClose={() => setSelectedApp(null)}
      />
    </>
  );
}