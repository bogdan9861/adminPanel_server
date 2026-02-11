/*
  Warnings:

  - You are about to drop the column `excerpt` on the `News` table. All the data in the column will be lost.
  - You are about to drop the column `isFeatured` on the `News` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `News` table. All the data in the column will be lost.
  - You are about to drop the column `content` on the `Promotion` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `Promotion` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `News_slug_key` ON `News`;

-- DropIndex
DROP INDEX `Promotion_slug_key` ON `Promotion`;

-- AlterTable
ALTER TABLE `News` DROP COLUMN `excerpt`,
    DROP COLUMN `isFeatured`,
    DROP COLUMN `slug`;

-- AlterTable
ALTER TABLE `Promotion` DROP COLUMN `content`,
    DROP COLUMN `slug`;
