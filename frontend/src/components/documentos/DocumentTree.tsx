import { Paper } from "@mui/material";
import {
  SimpleTreeView,
  TreeItem,
} from "@mui/x-tree-view";

import type {
  Documento,
} from "../../types/documento.types";

import {
  construirArbol,
} from "../../utils/document-tree.util";

type Props = {
  documentos: Documento[];

  onSelectDocumento: (
    documentoId: number,
  ) => void;

  onFiltrarHito?: (
    hito: string,
  ) => void;

  onFiltrarInfraestructura?: (
    infraestructura: string,
  ) => void;

  onFiltrarCategoria?: (
    categoria: string,
  ) => void;

  onFiltrarTipo?: (
    tipo: string,
  ) => void;

  onFiltrarChrono?: (
    chrono: string,
  ) => void;
};

export default function DocumentTree({
  documentos,
  onSelectDocumento,
  onFiltrarHito,
  onFiltrarInfraestructura,
  onFiltrarCategoria,
  onFiltrarTipo,
  onFiltrarChrono,
}: Props) {

  const estructura =
    construirArbol(
      documentos,
    );

  return (

    <Paper
      sx={{
        p: 1,
        borderRadius: 2,
        boxShadow: "none",
      }}
    >

      <SimpleTreeView>

        {Object.entries(
          estructura,
        ).map(
          ([
            hito,
            infraestructuras,
          ]) => (

            <TreeItem
              key={hito}
              itemId={hito}
              label={hito}
              onClick={(e) => {
                e.stopPropagation();
                onFiltrarHito?.(
                  hito,
                );
              }}
            >

              {Object.entries(
                infraestructuras,
              ).map(
                ([
                  infraestructura,
                  categorias,
                ]) => (

                  <TreeItem
                    key={`${hito}-${infraestructura}`}
                    itemId={`${hito}-${infraestructura}`}
                    label={infraestructura}
                    onClick={(e) => {
                      e.stopPropagation();
                      onFiltrarInfraestructura?.(
                        infraestructura,
                      );
                    }}
                  >

                    {Object.entries(
                      categorias,
                    ).map(
                      ([
                        categoria,
                        tipos,
                      ]) => (

                        <TreeItem
                          key={`${hito}-${infraestructura}-${categoria}`}
                          itemId={`${hito}-${infraestructura}-${categoria}`}
                          label={categoria}
                          onClick={(e) => {
                            e.stopPropagation();
                            onFiltrarCategoria?.(
                              categoria,
                            );
                          }}
                        >

                          {Object.entries(
                            tipos,
                          ).map(
                            ([
                              tipo,
                              docs,
                            ]) => (

                              <TreeItem
                                key={`${categoria}-${tipo}`}
                                itemId={`${categoria}-${tipo}`}
                                label={tipo}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onFiltrarTipo?.(
                                    tipo,
                                  );
                                }}
                              >

                                {docs.map(
                                  ({
                                    chrono,
                                    documento,
                                  }) => (

                                    <TreeItem
                                      key={
                                        documento.id_documento
                                      }
                                      itemId={`doc-${documento.id_documento}`}
                                      label={
                                        chrono
                                      }
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onFiltrarChrono?.(
                                          chrono,
                                        );
                                      }}
                                    >

                                      {documento.documento_version?.map(
                                        (
                                          version,
                                        ) => (

                                          <TreeItem
                                            key={
                                              version.id_doc_ver
                                            }
                                            itemId={`ver-${version.id_doc_ver}`}
                                            label={`${version.version.codigo_version}-${version.revision.codigo_revision}`}
                                            onClick={(e) => {
                                              e.stopPropagation();

                                              onSelectDocumento(
                                                documento.id_documento,
                                              );
                                            }}
                                          />

                                        ),
                                      )}

                                    </TreeItem>

                                  ),
                                )}

                              </TreeItem>

                            ),
                          )}

                        </TreeItem>

                      ),
                    )}

                  </TreeItem>

                ),
              )}

            </TreeItem>

          ),
        )}

      </SimpleTreeView>

    </Paper>

  );

}