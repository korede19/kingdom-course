-- Session ids are now stored as SHA-256 hashes of the cookie value. Existing rows hold raw cookie
-- values, so remove them (everyone signs in once more) rather than leave usable tokens in the database.
DELETE FROM "Session";
DELETE FROM "AdminSession";

-- Admin two-step login.
ALTER TABLE "Admin" ADD COLUMN "totpSecret" TEXT,
ADD COLUMN "totpEnabledAt" TIMESTAMP(3),
ADD COLUMN "totpLastStep" INTEGER;

ALTER TABLE "AdminSession" ADD COLUMN "mfaPending" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "mfaAttempts" INTEGER NOT NULL DEFAULT 0;

CREATE TABLE "AdminRecoveryCode" (
    "id" TEXT NOT NULL,
    "adminId" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdminRecoveryCode_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "AdminRecoveryCode_adminId_idx" ON "AdminRecoveryCode"("adminId");

ALTER TABLE "AdminRecoveryCode" ADD CONSTRAINT "AdminRecoveryCode_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE CASCADE ON UPDATE CASCADE;
