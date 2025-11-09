/*
  Warnings:

  - You are about to drop the column `numCols` on the `Table` table. All the data in the column will be lost.
  - You are about to drop the column `numRows` on the `Table` table. All the data in the column will be lost.
  - You are about to drop the `Cell` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `rows` to the `Table` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Cell" DROP CONSTRAINT "Cell_tableId_fkey";

-- AlterTable
ALTER TABLE "Table" DROP COLUMN "numCols",
DROP COLUMN "numRows",
ADD COLUMN     "rows" JSONB NOT NULL;

-- DropTable
DROP TABLE "public"."Cell";
