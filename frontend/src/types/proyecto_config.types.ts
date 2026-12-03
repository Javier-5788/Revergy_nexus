export interface ConfiguracionProyecto {

  hitos: {
    id_hito: number;
    codigo_hito: string;
    nombre_hito: string;
  }[];

  infraestructuras: {
    id_infraestructura: number;
    codigo_infraestructura: string;
    nombre_infraestructura: string;
  }[];

  fases: {
    id_fase: number;
    codigo_fase: string;
    nombre_fase: string;
  }[];

  categorias: {
    id_categoria: number;
    codigo_categoria: string;
    nombre_categoria: string;
  }[];

  tiposDocumento: {
    id_tipo_documento: number;
    codigo_documento: string;
    nombre_documento: string;
  }[];

  versiones: {
    id_version: number;
    codigo_version: string;
  }[];

  revisiones: {
    id_revision: number;
    codigo_revision: string;
  }[];

  componentesCodigo: {
    id_pro_comp_cod: number;
    componente: string;
    orden_pro_com_cod: number;
  }[];

}