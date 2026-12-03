import { Module } from "@nestjs/common";

import { PrismaModule }
from "../../prisma/prisma.module";

import { ConfiguracionProyectoController }
from "./configuracion-proyecto.controller";

import { ConfiguracionProyectoService }
from "./configuracion-proyecto.service";

@Module({

  imports: [
    PrismaModule,
  ],

  controllers: [
    ConfiguracionProyectoController,
  ],

  providers: [
    ConfiguracionProyectoService,
  ],

})

export class ConfiguracionProyectoModule {}