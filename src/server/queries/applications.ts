import { db } from '@/lib/db';
import { JobApplication } from '@/types';

/**
 * Fetch all job applications ordered by creation date (newest first).
 */
export async function getJobApplications(): Promise<JobApplication[]> {
  try {
    const applications = await db.jobApplication.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Map Prisma result to match our application TypeScript interface
    return applications as unknown as JobApplication[];
  } catch (error) {
    console.error('Failed to fetch job applications:', error);
    throw new Error('Could not load applications.');
  }
}

/**
 * Fetch job applications that require follow-up attention.
 * Returns applications where targetFollowUpDate is today or earlier.
 */
export async function getDueFollowUps(): Promise<JobApplication[]> {
  try {
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const dueApplications = await db.jobApplication.findMany({
      where: {
        targetFollowUpDate: {
          lte: todayEnd,
        },
        // We exclude rejected or completed applications from active follow-ups
        status: {
          notIn: ['REJECTED', 'OFFER'],
        },
      },
      orderBy: {
        targetFollowUpDate: 'asc',
      },
    });

    return dueApplications as unknown as JobApplication[];
  } catch (error) {
    console.error('Failed to fetch due follow-ups:', error);
    throw new Error('Could not load due follow-ups.');
  }
}