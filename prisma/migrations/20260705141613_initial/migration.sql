-- CreateTable
CREATE TABLE `FinanceList` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(191) NOT NULL,
    `nominal` DECIMAL(65, 30) NOT NULL,
    `moneyflow` ENUM('income', 'expense') NOT NULL,
    `date` DATETIME(3) NOT NULL,
    `currency` ENUM('IDR', 'USD') NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
