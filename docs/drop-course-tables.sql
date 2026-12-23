-- Run ONLY after the student data has been copied to the Academy database.
-- The keynote app no longer uses these tables. Donation.userId stays as a plain, unused column.
ALTER TABLE "Donation" DROP CONSTRAINT IF EXISTS "Donation_userId_fkey";
DROP TABLE IF EXISTS "OrderItem", "Order", "CartItem", "PassportApplication", "LessonProgress",
  "PasswordResetCode", "Session", "User" CASCADE;
