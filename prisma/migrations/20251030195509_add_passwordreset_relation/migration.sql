/*
  Warnings:

  - You are about to drop the column `address` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `dob` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `fullName` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `ssn` on the `Order` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "PasswordReset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "usedAt" DATETIME,
    CONSTRAINT "PasswordReset_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "plan" TEXT NOT NULL,
    "purpose" TEXT,
    "payer" TEXT,
    "applicantName" TEXT,
    "applicantEmail" TEXT,
    "applicantAddress" TEXT,
    "applicantLast4" TEXT,
    "reviewerEmail" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    "vendorRequestId" TEXT,
    "vendorStatus" TEXT,
    "vendorSummary" TEXT,
    "vendorReportUrl" TEXT
);
INSERT INTO "new_Order" ("applicantEmail", "createdAt", "id", "payer", "plan", "purpose", "reviewerEmail", "status", "updatedAt") SELECT "applicantEmail", "createdAt", "id", "payer", "plan", "purpose", "reviewerEmail", "status", "updatedAt" FROM "Order";
DROP TABLE "Order";
ALTER TABLE "new_Order" RENAME TO "Order";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "PasswordReset_token_key" ON "PasswordReset"("token");

-- CreateIndex
CREATE INDEX "PasswordReset_userId_idx" ON "PasswordReset"("userId");
