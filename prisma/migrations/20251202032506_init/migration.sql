/*
  Warnings:

  - A unique constraint covering the columns `[organization_id,user_id]` on the table `Wallet` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Wallet_organization_id_user_id_key` ON `Wallet`(`organization_id`, `user_id`);
