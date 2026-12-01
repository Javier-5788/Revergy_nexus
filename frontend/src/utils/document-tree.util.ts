import type {
  Documento,
} from "../types/documento.types";

export function construirArbol(
  documentos: Documento[],
) {

  const arbol: Record<
    string,
    Record<
      string,
      Record<
        string,
        Record<
          string,
          {
            chrono: string;
            documento: Documento;
          }[]
        >
      >
    >
  > = {};

  documentos.forEach(
    (documento) => {

      const hito =
        `${documento.hito.codigo_hito} ${documento.hito.nombre_hito}`;

      const infraestructura =
        documento.infraestructura
          .codigo_infraestructura;

      const categoria =
        documento.categoria
          .codigo_categoria;

      const tipo =
        documento.tipo_documento
          .codigo_documento;

      const chrono =
        `${tipo}_${documento.consecutivo
          .toString()
          .padStart(4, "0")}`;

      if (!arbol[hito]) {
        arbol[hito] = {};
      }

      if (
        !arbol[hito][infraestructura]
      ) {
        arbol[hito][infraestructura] =
          {};
      }

      if (
        !arbol[hito][infraestructura][categoria]
      ) {
        arbol[hito][infraestructura][categoria] =
          {};
      }

      if (
        !arbol[hito][infraestructura][categoria][tipo]
      ) {
        arbol[hito][infraestructura][categoria][tipo] =
          [];
      }

      arbol[hito][infraestructura][categoria][tipo]
        .push({

          chrono,

          documento,

        });

    },
  );

  return arbol;

}