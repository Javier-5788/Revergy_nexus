import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDocumentExplorer } from "../../context/DocumentExplorerContext";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import { useProyecto } from "../../context/ProyectoContext";

import { documentoService } from "../../services/documento.service";

import type {
  Documento,
} from "../../types/documento.types";

export default function DocumentoListPage() {

  const { proyectoActivo } =
    useProyecto();

  const navigate =
    useNavigate();

  const [documentos,
    setDocumentos] =
    useState<Documento[]>(
      [],
    );

  const [documentosFiltrados,
    setDocumentosFiltrados] =
    useState<Documento[]>(
      [],
    );

  const [cargando,
    setCargando] =
    useState(true);

  const [error,
    setError] =
    useState("");

  const proyectoId =
    proyectoActivo?.proyecto_id ?? null;

  const {
  filtroHito,
  filtroInfraestructura,
  filtroCategoria,
  filtroTipo,
  filtroChrono,
  limpiarFiltros,
} = useDocumentExplorer();

  useEffect(() => {

    let resultado =
      [...documentos];

    if (filtroHito) {

      resultado =
        resultado.filter(
          (documento) =>

            `${documento.hito.codigo_hito} ${documento.hito.nombre_hito}` ===
            filtroHito,

        );

    }

    if (
      filtroInfraestructura
    ) {

      resultado =
        resultado.filter(
          (documento) =>

            documento
              .infraestructura
              .codigo_infraestructura ===
            filtroInfraestructura,

        );

    }

    if (
      filtroCategoria
    ) {

      resultado =
        resultado.filter(
          (documento) =>

            documento
              .categoria
              .codigo_categoria ===
            filtroCategoria,

        );

    }

    if (
      filtroTipo
    ) {

      resultado =
        resultado.filter(
          (documento) =>

            documento
              .tipo_documento
              .codigo_documento ===
            filtroTipo,

        );

    }

    if (
      filtroChrono
    ) {

      resultado =
        resultado.filter(
          (documento) =>

            `${documento.tipo_documento.codigo_documento}_${documento.consecutivo
              .toString()
              .padStart(
                4,
                "0",
              )}` ===
            filtroChrono,

        );

    }

    setDocumentosFiltrados(
      resultado,
    );

  }, [
    documentos,
    filtroHito,
    filtroInfraestructura,
    filtroCategoria,
    filtroTipo,
    filtroChrono,
  ]);
  useEffect(() => {

    if (!proyectoId) {

      setDocumentos([]);
      setDocumentosFiltrados([]);
      setCargando(false);

      return;

    }

    const idProyecto =
      proyectoId;

    let vigente = true;

    async function cargarDocumentos() {

      setCargando(true);
      setError("");

      try {

        const resultado =
          await documentoService.obtenerPorProyecto(
            idProyecto,
          );

        if (vigente) {

          setDocumentos(
            resultado,
          );

          setDocumentosFiltrados(
            resultado,
          );

        }

      } catch {

        if (vigente) {

          setError(
            "No se pudieron cargar los documentos del proyecto.",
          );

        }

      } finally {

        if (vigente) {

          setCargando(false);

        }

      }

    }

    void cargarDocumentos();

    return () => {

      vigente = false;

    };

  }, [proyectoId]);

  return (

    <Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mb: 2,
        }}
      >

        <Button
          variant="outlined"
          size="small"
          disabled={
            documentos.length ===
            documentosFiltrados.length
          }
          onClick={limpiarFiltros}
        >
          Mostrar todos
        </Button>

      </Box>

      {error && (

        <Alert
          severity="error"
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>

      )}

      {cargando ? (

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 6,
          }}
        >
          <CircularProgress />
        </Box>

      ) : error ? null : documentos.length === 0 ? (

        <Alert severity="info">
          Este proyecto todavía no tiene documentos registrados.
        </Alert>

      ) : documentosFiltrados.length === 0 ? (

        <Alert severity="info">
          No hay documentos que coincidan con el filtro seleccionado.
        </Alert>

      ) : (

        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
          }}
        >

          <Table>

            <TableHead>

              <TableRow>

                <TableCell>
                  Código
                </TableCell>

                <TableCell>
                  Nombre
                </TableCell>

                <TableCell>
                  Tipo
                </TableCell>

                <TableCell>
                  Estado
                </TableCell>

                <TableCell>
                  Fecha de creación
                </TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {documentosFiltrados.map(
                (documento) => (

                  <TableRow
                    key={
                      documento.id_documento
                    }
                    hover
                    sx={{
                      cursor:
                        "pointer",
                    }}
                    onClick={() =>
                      navigate(
                        `/documentos/${documento.id_documento}`,
                      )
                    }
                  >

                    <TableCell>
                      {
                        documento.codigo_documento
                      }
                    </TableCell>

                    <TableCell>
                      {
                        documento.nombre_documento
                      }
                    </TableCell>

                    <TableCell>
                      {
                        documento
                          .tipo_documento
                          ?.nombre_documento ??
                        "-"
                      }
                    </TableCell>

                    <TableCell>
                      {
                        documento
                          .estado_documento
                          ?.nombre_estado_documento ??
                        "-"
                      }
                    </TableCell>

                    <TableCell>

                      {new Intl.DateTimeFormat(
                        "es-CO",
                        {
                          dateStyle:
                            "medium",
                        },
                      ).format(
                        new Date(
                          documento.fecha_creacion,
                        ),
                      )}

                    </TableCell>

                  </TableRow>

                ),
              )}

            </TableBody>

          </Table>

        </TableContainer>

      )}

    </Box>

  );

}