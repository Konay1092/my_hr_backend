/*
  Warnings:

  - A unique constraint covering the columns `[organization_id,name]` on the table `OrganizationDepartment` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[organization_id,name]` on the table `OrganizationEmployeeType` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[organization_id,email]` on the table `OrganizationUser` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `OrganizationDepartment_organization_id_name_key` ON `OrganizationDepartment`(`organization_id`, `name`);

-- CreateIndex
CREATE UNIQUE INDEX `OrganizationEmployeeType_organization_id_name_key` ON `OrganizationEmployeeType`(`organization_id`, `name`);

-- CreateIndex
CREATE UNIQUE INDEX `OrganizationUser_organization_id_email_key` ON `OrganizationUser`(`organization_id`, `email`);
