-- DropForeignKey
ALTER TABLE `services` DROP FOREIGN KEY `services_appointment_id_fkey`;

-- DropIndex
DROP INDEX `services_appointment_id_fkey` ON `services`;

-- AlterTable
ALTER TABLE `services` MODIFY `appointment_id` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `services` ADD CONSTRAINT `services_appointment_id_fkey` FOREIGN KEY (`appointment_id`) REFERENCES `appointments`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
