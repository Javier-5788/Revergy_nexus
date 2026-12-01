/*
  Warnings:

  - Added the required column `hito_id` to the `documento` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `documento` ADD COLUMN `hito_id` INTEGER NOT NULL;

-- CreateTable
CREATE TABLE `hito` (
    `id_hito` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo_hito` VARCHAR(20) NOT NULL,
    `nombre_hito` VARCHAR(150) NOT NULL,
    `estado_hito` ENUM('Activo', 'Inactivo') NULL DEFAULT 'Activo',

    UNIQUE INDEX `codigo_hito`(`codigo_hito`),
    PRIMARY KEY (`id_hito`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `listado_maestro` (
    `id_listado_maestro` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto_id` INTEGER NOT NULL,
    `codigo_documento` VARCHAR(150) NOT NULL,
    `nombre_documento` VARCHAR(255) NOT NULL,
    `infraestructura_id` INTEGER NOT NULL,
    `fase_id` INTEGER NOT NULL,
    `categoria_id` INTEGER NOT NULL,
    `tipo_documento_id` INTEGER NOT NULL,
    `consecutivo` INTEGER NOT NULL,
    `fecha_programada` DATE NULL,
    `estado_registro` ENUM('Activo', 'Inactivo') NULL DEFAULT 'Activo',

    UNIQUE INDEX `uk_listado_codigo`(`proyecto_id`, `codigo_documento`),
    PRIMARY KEY (`id_listado_maestro`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `validacion_documento` (
    `id_validacion` INTEGER NOT NULL AUTO_INCREMENT,
    `documento_id` INTEGER NOT NULL,
    `resultado` ENUM('VALIDO', 'ADVERTENCIA', 'ERROR') NOT NULL,
    `mensaje` TEXT NULL,
    `usuario_validacion` INTEGER NULL,
    `fecha_validacion` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id_validacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `fk_cd_estado_comentario` ON `comentario_documento`(`estado_comentario_id`);

-- CreateIndex
CREATE INDEX `fk_cd_usuario_atencion` ON `comentario_documento`(`usuario_atencion`);

-- CreateIndex
CREATE INDEX `fk_cd_usuario_cierre` ON `comentario_documento`(`usuario_cierre`);

-- CreateIndex
CREATE INDEX `idx_doc_hito` ON `documento`(`hito_id`);

-- CreateIndex
CREATE INDEX `fk_hc_comentario` ON `historial_comentario`(`comentario_id`);

-- CreateIndex
CREATE INDEX `fk_hc_estado_anterior` ON `historial_comentario`(`estado_anterior_id`);

-- CreateIndex
CREATE INDEX `fk_hc_estado_nuevo` ON `historial_comentario`(`estado_nuevo_id`);

-- CreateIndex
CREATE INDEX `fk_hc_usuario` ON `historial_comentario`(`usuario_id`);

-- AddForeignKey
ALTER TABLE `comentario_documento` ADD CONSTRAINT `fk_cd_estado_comentario` FOREIGN KEY (`estado_comentario_id`) REFERENCES `estado_comentario`(`id_estado_comentario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `comentario_documento` ADD CONSTRAINT `fk_cd_usuario_atencion` FOREIGN KEY (`usuario_atencion`) REFERENCES `usuario`(`id_usuario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `comentario_documento` ADD CONSTRAINT `fk_cd_usuario_cierre` FOREIGN KEY (`usuario_cierre`) REFERENCES `usuario`(`id_usuario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `documento` ADD CONSTRAINT `fk_doc_hito` FOREIGN KEY (`hito_id`) REFERENCES `hito`(`id_hito`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `historial_comentario` ADD CONSTRAINT `fk_hc_comentario` FOREIGN KEY (`comentario_id`) REFERENCES `comentario_documento`(`id_com_doc`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `historial_comentario` ADD CONSTRAINT `fk_hc_estado_anterior` FOREIGN KEY (`estado_anterior_id`) REFERENCES `estado_comentario`(`id_estado_comentario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `historial_comentario` ADD CONSTRAINT `fk_hc_estado_nuevo` FOREIGN KEY (`estado_nuevo_id`) REFERENCES `estado_comentario`(`id_estado_comentario`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `historial_comentario` ADD CONSTRAINT `fk_hc_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuario`(`id_usuario`) ON DELETE RESTRICT ON UPDATE RESTRICT;
