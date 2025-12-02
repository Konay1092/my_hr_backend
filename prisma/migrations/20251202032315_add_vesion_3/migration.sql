/*
  Warnings:

  - A unique constraint covering the columns `[user_id,month,year]` on the table `Payslip` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Payslip_user_id_month_year_key` ON `Payslip`(`user_id`, `month`, `year`);
