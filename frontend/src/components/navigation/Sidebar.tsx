import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logoRevergy from "../../assets/1-revergy_cuadrado.jpg";
import "../../App.css";
import DocumentTree from "../documentos/DocumentTree";
import { useProyecto } from "../../context/ProyectoContext";
import type { Documento } from "../../types/documento.types";
import { documentoService } from "../../services/documento.service";
import { useDocumentExplorer } from "../../context/DocumentExplorerContext";

const menuItems = [
  { label: "Mis proyectos", path: "/", icon: FolderOutlinedIcon },
  { label: "Resumen", path: "/dashboard", icon: DashboardOutlinedIcon },
  { label: "Documentos", path: "/documentos", icon: DescriptionOutlinedIcon },
  { label: "Comentarios", path: "/comentarios", icon: ChatBubbleOutlineIcon },
  { label: "TMT", path: "/tmt", icon: SendOutlinedIcon },
];

type SidebarProps = {
  onNavigate?: () => void;
};

export default function Sidebar({ onNavigate }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { proyectoActivo } = useProyecto();
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const {
    seleccionarHito,
    seleccionarInfraestructura,
    seleccionarCategoria,
    seleccionarTipo,
    seleccionarChrono,
  } = useDocumentExplorer();

  useEffect(() => {
    if (!proyectoActivo) {
      setDocumentos([]);
      return;
    }

    const proyectoId = proyectoActivo.proyecto_id;
    let active = true;

    async function cargarDocumentos() {
      try {
        const datos = await documentoService.obtenerPorProyecto(proyectoId);
        if (active) {
          setDocumentos(datos);
        }
      } catch (error) {
        console.error("Error al cargar documentos:", error);
      }
    }

    void cargarDocumentos();

    return () => {
      active = false;
    };
  }, [proyectoActivo]);

  return (
    <Box className="sidebar-root">
      <Box className="sidebar-header">
        <Box
          component="img"
          src={logoRevergy}
          alt="Logo Revergy"
          translate="no"
          className="sidebar-logo"
        />
        <Typography variant="h6" className="sidebar-title">
          <Box translate="no">NEXUS</Box>
        </Typography>
        <Typography variant="body2" color="text.secondary" className="sidebar-subtitle">
          Gestión documental
        </Typography>
      </Box>

      <Divider />

      <Typography
        variant="caption"
        color="text.secondary"
        className="sidebar-section-label"
      >
        PROYECTO
      </Typography>

      <Typography
        sx={{
          px: 2,
          py: 1,
          fontWeight: 700,
        }}
      >
        {proyectoActivo?.nombre_proyecto ?? "Sin proyecto seleccionado"}
      </Typography>

      {proyectoActivo && (
        <Box
          sx={{
            px: 1,
            py: 1,
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              px: 2,
              pb: 1,
              display: "block",
              fontWeight: 700,
            }}
          >
            EXPLORADOR DOCUMENTAL
          </Typography>

          <Box
            sx={{
              maxHeight: 350,
              overflowY: "auto",
              px: 1,
            }}
          >
            <DocumentTree
              documentos={documentos}
              onSelectDocumento={(documentoId: number) => {
                navigate(`/documentos/${documentoId}`);
                onNavigate?.();
              }}
              onFiltrarHito={seleccionarHito}
              onFiltrarInfraestructura={seleccionarInfraestructura}
              onFiltrarCategoria={seleccionarCategoria}
              onFiltrarTipo={seleccionarTipo}
              onFiltrarChrono={seleccionarChrono}
            />
          </Box>
        </Box>
      )}

      <Divider />

      <List className="sidebar-nav-list" disablePadding>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const selected =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);

          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => {
                navigate(item.path);
                onNavigate?.();
              }}
              sx={{ mb: 0.5, borderRadius: 2 }}
            >
              <ListItemIcon sx={{ minWidth: 38, color: "inherit" }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}