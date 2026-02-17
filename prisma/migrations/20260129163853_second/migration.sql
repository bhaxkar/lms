/*
  Warnings:

  - You are about to drop the column `amount` on the `Fine` table. All the data in the column will be lost.
  - Added the required column `fineAmount` to the `Fine` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Fine" DROP COLUMN "amount",
ADD COLUMN     "fineAmount" DOUBLE PRECISION NOT NULL;
