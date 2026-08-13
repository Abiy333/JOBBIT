'use server';

import { db } from '@/lib/db';
import { ApplicationStatus } from '@/types';
import { revalidatePath } from 'next/cache';

export interface CreateApplicationInput {
  companyName: string;
  roleTitle: string;
  jobUrl?: string;
  status?: ApplicationStatus;
  appliedDate: Date;
  targetFollowUpDate: Date;
  salaryRange?: string;
  notes?: string;
}

/**
 * Server action to create a new job application.
 */
export async function createJobApplication(input: CreateApplicationInput) {
  try {
    const application = await db.jobApplication.create({
      data: {
        companyName: input.companyName,
        roleTitle: input.roleTitle,
        jobUrl: input.jobUrl || null,
        status: input.status || 'APPLIED',
        appliedDate: input.appliedDate,
        targetFollowUpDate: input.targetFollowUpDate,
        salaryRange: input.salaryRange || null,
        notes: input.notes || null,
      },
    });

    // Purge cached dashboard routes so the UI instantly shows updated data
    revalidatePath('/');
    revalidatePath('/applications');

    return { success: true, data: application };
  } catch (error) {
    console.error('Failed to create application:', error);
    return { success: false, error: 'Failed to create application.' };
  }
}

/**
 * Server action to update application status and adjust target follow-up date.
 */
export async function updateApplicationStatus(
  id: string,
  status: ApplicationStatus,
  nextFollowUpDate?: Date
) {
  try {
    const application = await db.jobApplication.update({
      where: { id },
      data: {
        status,
        ...(nextFollowUpDate && { targetFollowUpDate: nextFollowUpDate }),
        ...(status === 'REJECTED' || status === 'OFFER' ? { lastFollowedUpAt: new Date() } : {}),
      },
    });

    revalidatePath('/');
    revalidatePath('/applications');

    return { success: true, data: application };
  } catch (error) {
    console.error('Failed to update application:', error);
    return { success: false, error: 'Failed to update application.' };
  }
}