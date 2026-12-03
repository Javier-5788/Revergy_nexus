import { api } from "./api";

import type {
  ConfiguracionProyecto,
} from "../types/proyecto_config.types";

export const proyectoConfigService = {

  async obtenerConfiguracion(
    proyectoId: number,
  ): Promise<ConfiguracionProyecto> {

    const { data } =
      await api.get(
        `/configuracion-proyecto/${proyectoId}`,
      );

    return data;

  },

};
