-- CreateTable
CREATE TABLE "JobApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "companyName" TEXT NOT NULL,
    "roleTitle" TEXT NOT NULL,
    "jobUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'APPLIED',
    "appliedDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "targetFollowUpDate" DATETIME NOT NULL,
    "lastFollowedUpAt" DATETIME,
    "salaryRange" TEXT,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "JobApplication_targetFollowUpDate_idx" ON "JobApplication"("targetFollowUpDate");

-- CreateIndex
CREATE INDEX "JobApplication_status_idx" ON "JobApplication"("status");
