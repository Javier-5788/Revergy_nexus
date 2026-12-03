import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UseGuards,
} from "@nestjs/common";
import { ComentarioDocumentoService } from "./comentario-documento.service";
import { CrearComentarioDto } from "./dto/crear-comentariodocumento.dto";
import { JwtAuthGuard } from "../autenticacion/guards/jwt-auth.guard";

type AuthenticatedRequest = {
  user: {
    userId: number;
  };
};

@Controller("comentario-documento")
@UseGuards(JwtAuthGuard)
export class ComentarioDocumentoController {
  constructor(
    private readonly comentarioDocumentoService: ComentarioDocumentoService,
  ) {}

  @Post()
  crearComentario(
    @Body() dto: CrearComentarioDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.comentarioDocumentoService.crearComentario(
      dto,
      req.user.userId,
    );
  }

  @Get("documento/:id")
  obtenerComentariosDocumento(
    @Param("id", ParseIntPipe) id: number,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.comentarioDocumentoService.obtenerComentariosDocumento(
      id,
      req.user.userId,
    );
  }

  @Get("proyecto/:id")
  obtenerComentariosProyecto(
    @Param("id", ParseIntPipe) id: number,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.comentarioDocumentoService.obtenerComentariosProyecto(
      id,
      req.user.userId,
    );
  }

  @Patch(":id/atender")
  atenderComentario(
    @Param("id", ParseIntPipe) id: number,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.comentarioDocumentoService.atenderComentario(
      id,
      req.user.userId,
    );
  }

  @Patch(":id/cerrar")
  cerrarComentario(
    @Param("id", ParseIntPipe) id: number,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.comentarioDocumentoService.cerrarComentario(
      id,
      req.user.userId,
    );
  }
}