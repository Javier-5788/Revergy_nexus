export interface Documento {
  id_documento: number;

  codigo_documento: string;

  nombre_documento: string;

  fecha_creacion: string;

  categoria: {
    id_categoria: number;
    codigo_categoria: string;
    nombre_categoria: string;

  };
  infraestructura: {
    id_infraestructura: number;
    codigo_infraestructura: string;
    nombre_infraestructura: string;
  };
  hito: {
    id_hito: number;
    codigo_hito: string;
    nombre_hito: string;
  };
  fase: {
    id_fase: number;
    nombre_fase: string;
  };
  tipo_documento: {
    id_tipo_documento: number;
    codigo_documento: string;
    nombre_documento: string;
  };

  documento_version: {
    id_doc_ver: number;

    version: {
      codigo_version: string;
    };

    revision: {
      codigo_revision: string;
    };

  }[];

  estado_documento: {
    nombre_estado_documento: string;
  };

  consecutivo: number;


}


export interface DocumentoVersionHistorial {
  id_doc_ver: number;
  fecha_carga: string;
  comentario: string | null;
  version: {
    codigo_version: string;
  };
  hito: {
    id_hito: number;
    codigo_hito: string;
    nombre_hito: string;
  };
  infraestructura: {
    id_infraestructura: number;
    codigo_infraestructura: string;
    nombre_infraestructura: string;
  };
  revision: {
    codigo_revision: string;
  };
  usuario: {
    nombre_usuario: string;
  };
}

export interface DocumentoDetalle extends Documento {
  categoria: {
    id_categoria: number;
    codigo_categoria: string;
    nombre_categoria: string;

  };
  fase: {
    nombre_fase: string;
    id_fase: number;
  };
  hito: {
    id_hito: number;
    codigo_hito: string;
    nombre_hito: string;
  };
  infraestructura: {
    id_infraestructura: number;
    codigo_infraestructura: string;
    nombre_infraestructura: string;
  };
  version: {
    codigo_version: string;
  };
  revision: {
    codigo_revision: string;
  };
  documento_version: DocumentoVersionHistorial[];
}