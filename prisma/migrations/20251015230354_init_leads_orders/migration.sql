-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "plan" TEXT,
    "status" TEXT NOT NULL DEFAULT 'NEW'
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "plan" TEXT NOT NULL,
    "purpose" TEXT,
    "payer" TEXT,
    "fullName" TEXT,
    "dob" TEXT,
    "ssn" TEXT,
    "address" TEXT,
    "email" TEXT,
    "reviewerEmail" TEXT,
    "applicantEmail" TEXT,
    "status" TEXT NOT NULL DEFAULT 'RECEIVED'
);
