-- CreateTable
CREATE TABLE `proyecto_hito` (
    `id_proyecto_hito` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `hito_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_hito_proyecto_id_hito_id_key`(`proyecto_id`, `hito_id`),
    PRIMARY KEY (`id_proyecto_hito`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyecto_infraestructura` (
    `id_proyecto_infraestructura` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `infraestructura_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_infraestructura_proyecto_id_infraestructura_id_key`(`proyecto_id`, `infraestructura_id`),
    PRIMARY KEY (`id_proyecto_infraestructura`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyecto_categoria` (
    `id_proyecto_categoria` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `categoria_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_categoria_proyecto_id_categoria_id_key`(`proyecto_id`, `categoria_id`),
    PRIMARY KEY (`id_proyecto_categoria`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyecto_tipo_documento` (
    `id_proyecto_tipo_doc` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `tipo_documento_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_tipo_documento_proyecto_id_tipo_documento_id_key`(`proyecto_id`, `tipo_documento_id`),
    PRIMARY KEY (`id_proyecto_tipo_doc`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyecto_version` (
    `id_proyecto_version` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `version_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_version_proyecto_id_version_id_key`(`proyecto_id`, `version_id`),
    PRIMARY KEY (`id_proyecto_version`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyecto_revision` (
    `id_proyecto_revision` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `revision_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_revision_proyecto_id_revision_id_key`(`proyecto_id`, `revision_id`),
    PRIMARY KEY (`id_proyecto_revision`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proyecto_fase` (
    `id_proyecto_fase` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `fase_id` INTEGER NOT NULL,

    UNIQUE INDEX `proyecto_fase_proyecto_id_fase_id_key`(`proyecto_id`, `fase_id`),
    PRIMARY KEY (`id_proyecto_fase`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `proyecto_hito` ADD CONSTRAINT `proyecto_hito_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_hito` ADD CONSTRAINT `proyecto_hito_hito_id_fkey` FOREIGN KEY (`hito_id`) REFERENCES `hito`(`id_hito`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_infraestructura` ADD CONSTRAINT `proyecto_infraestructura_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_infraestructura` ADD CONSTRAINT `proyecto_infraestructura_infraestructura_id_fkey` FOREIGN KEY (`infraestructura_id`) REFERENCES `infraestructura`(`id_infraestructura`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_categoria` ADD CONSTRAINT `proyecto_categoria_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_categoria` ADD CONSTRAINT `proyecto_categoria_categoria_id_fkey` FOREIGN KEY (`categoria_id`) REFERENCES `categoria`(`id_categoria`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_tipo_documento` ADD CONSTRAINT `proyecto_tipo_documento_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_tipo_documento` ADD CONSTRAINT `proyecto_tipo_documento_tipo_documento_id_fkey` FOREIGN KEY (`tipo_documento_id`) REFERENCES `tipo_documento`(`id_tipo_documento`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_version` ADD CONSTRAINT `proyecto_version_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_version` ADD CONSTRAINT `proyecto_version_version_id_fkey` FOREIGN KEY (`version_id`) REFERENCES `version`(`id_version`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_revision` ADD CONSTRAINT `proyecto_revision_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_revision` ADD CONSTRAINT `proyecto_revision_revision_id_fkey` FOREIGN KEY (`revision_id`) REFERENCES `revision`(`id_revision`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_fase` ADD CONSTRAINT `proyecto_fase_proyecto_id_fkey` FOREIGN KEY (`proyecto_id`) REFERENCES `proyecto`(`id_proyecto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proyecto_fase` ADD CONSTRAINT `proyecto_fase_fase_id_fkey` FOREIGN KEY (`fase_id`) REFERENCES `fase`(`id_fase`) ON DELETE RESTRICT ON UPDATE CASCADE;
