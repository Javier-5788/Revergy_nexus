import { Body, Controller, Get, Param, ParseIntPipe, Put } from "@nestjs/common";
import { ConfiguracionProyectoService } from "./configuracion-proyecto.service";
import { ActualizarCodigoDocumentalDto } from "./dto/actualizar-proyecto-documental.dto";

@Controller("configuracion-proyecto")
export class ConfiguracionProyectoController {
  constructor(private readonly service: ConfiguracionProyectoService) {}

  @Get(":proyectoId")
  obtenerConfiguracion(@Param("proyectoId", ParseIntPipe) proyectoId: number) {
    return this.service.obtenerConfiguracion(proyectoId);
  }

  @Put(":proyectoId/codigo-documental")
  actualizarCodigoDocumental(
    @Param("proyectoId", ParseIntPipe) proyectoId: number,
    @Body() dto: ActualizarCodigoDocumentalDto,
  ) {
    return this.service.actualizarCodigoDocumental(proyectoId, dto);
  }
}