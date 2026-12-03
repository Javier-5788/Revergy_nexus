import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { ActualizarCodigoDocumentalDto } from "./dto/actualizar-proyecto-documental.dto";

@Injectable()
export class ConfiguracionProyectoService {
  constructor(private readonly prisma: PrismaService) {}

  async obtenerConfiguracion(proyectoId: number) {
    const [
      hitos,
      infraestructuras,
      fases,
      categorias,
      tiposDocumento,
      versiones,
      revisiones,
      componentesCodigo,
    ] = await Promise.all([
      this.prisma.proyecto_hito.findMany({
        where: { proyecto_id: proyectoId },
        include: { hito: true },
      }),
      this.prisma.proyecto_infraestructura.findMany({
        where: { proyecto_id: proyectoId },
        include: { infraestructura: true },
      }),
      this.prisma.proyecto_fase.findMany({
        where: { proyecto_id: proyectoId },
        include: { fase: true },
      }),
      this.prisma.proyecto_categoria.findMany({
        where: { proyecto_id: proyectoId },
        include: { categoria: true },
      }),
      this.prisma.proyecto_tipo_documento.findMany({
        where: { proyecto_id: proyectoId },
        include: { tipo_documento: true },
      }),
      this.prisma.proyecto_version.findMany({
        where: { proyecto_id: proyectoId },
        include: { version: true },
      }),
      this.prisma.proyecto_revision.findMany({
        where: { proyecto_id: proyectoId },
        include: { revision: true },
      }),
      this.prisma.proyecto_componentes_codigo.findMany({
        where: { proyecto_id: proyectoId },
        orderBy: { orden_pro_com_cod: "asc" },
      }),
    ]);

    return {
      hitos: hitos.map((item) => item.hito),
      infraestructuras: infraestructuras.map((item) => item.infraestructura),
      fases: fases.map((item) => item.fase),
      categorias: categorias.map((item) => item.categoria),
      tiposDocumento: tiposDocumento.map((item) => item.tipo_documento),
      versiones: versiones.map((item) => item.version),
      revisiones: revisiones.map((item) => item.revision),
      componentesCodigo,
    };
  }

  async actualizarCodigoDocumental(proyectoId: number, dto: ActualizarCodigoDocumentalDto) {
    await this.prisma.$transaction([
      this.prisma.proyecto.update({
        where: { id_proyecto: proyectoId },
        data: { codigo_separador: dto.separador },
      }),
      this.prisma.proyecto_componentes_codigo.deleteMany({
        where: { proyecto_id: proyectoId },
      }),
      this.prisma.proyecto_componentes_codigo.createMany({
        data: dto.componentes.map((componente) => ({
          proyecto_id: proyectoId,
          componente: componente.componente,
          orden_pro_com_cod: componente.orden,
        })),
      }),
    ]);

    return { ok: true };
  }
}