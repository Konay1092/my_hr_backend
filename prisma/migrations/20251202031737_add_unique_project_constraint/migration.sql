/*
  Warnings:

  - A unique constraint covering the columns `[organization_id,title]` on the table `Project` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Project_organization_id_title_key` ON `Project`(`organization_id`, `title`);
