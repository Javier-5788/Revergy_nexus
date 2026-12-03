import { Box, Tab, Tabs, Typography } from "@mui/material";
import { useState } from "react";
import CodigoDocumentalConfig from "../../components/configuracion/CodigoDocumentalConfig";

export default function ProyectoConfiguracionPage() {
  const [tabActiva, setTabActiva] = useState(0);
  const [componentesSeleccionados, setComponentesSeleccionados] = useState<string[]>([
    "PROYECTO",
    "CONSECUTIVO",
  ]);
  const [separador, setSeparador] = useState("-");

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Configuración Proyecto</Typography>
      <Tabs value={tabActiva} onChange={(_, nuevaTab) => setTabActiva(nuevaTab)} sx={{ mb: 3 }}>
        <Tab label="General" />
        <Tab label="Carpetas" />
        <Tab label="Documentos" />
        <Tab label="Código Documental" />
        <Tab label="Entregables" />
        <Tab label="Permisos" />
      </Tabs>
      {tabActiva === 0 && <Typography>Configuración general.</Typography>}
      {tabActiva === 1 && <Typography>Configuración de carpetas.</Typography>}
      {tabActiva === 2 && <Typography>Configuración documental.</Typography>}
      {tabActiva === 3 && (
        <CodigoDocumentalConfig
          componentesSeleccionados={componentesSeleccionados}
          setComponentesSeleccionados={setComponentesSeleccionados}
          separador={separador}
          setSeparador={setSeparador}
        />
      )}
      {tabActiva === 4 && <Typography>Configuración entregables.</Typography>}
      {tabActiva === 5 && <Typography>Configuración permisos.</Typography>}
    </Box>
  );
}