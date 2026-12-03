import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  FormGroup,
  IconButton,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

type Props = {
  componentesSeleccionados: string[];
  setComponentesSeleccionados: React.Dispatch<React.SetStateAction<string[]>>;
  separador: string;
  setSeparador: (value: string) => void;
};

const COMPONENTES_DISPONIBLES = [
  {
    codigo: "PROYECTO",
    ejemplo: "NEX",
  },

  {
    codigo: "CLIENTE",
    ejemplo: "REV",
  },

  {
    codigo: "FASE",
    ejemplo: "ING",
  },

  {
    codigo: "HITO",
    ejemplo: "LNTP",
  },

  {
    codigo: "INFRAESTRUCTURA",
    ejemplo: "BB",
  },

  {
    codigo: "CATEGORIA",
    ejemplo: "CIV",
  },

  {
    codigo: "TIPO_DOCUMENTO",
    ejemplo: "DWG",
  },

  {
    codigo: "CONSECUTIVO",
    ejemplo: "0001",
  },

  {
    codigo: "VERSION",
    ejemplo: "00",
  },

  {
    codigo: "REVISION",
    ejemplo: "A",
  },
];

export default function CodigoDocumentalConfig({
  componentesSeleccionados,
  setComponentesSeleccionados,
  separador,
  setSeparador,
}: Props) {
  function toggleComponente(
  componente: string,
) {

  setComponentesSeleccionados(
    (actuales) =>

      actuales.includes(
        componente,
      )

        ? actuales.filter(
            (item) =>
              item !== componente,
          )

        : [
            ...actuales,
            componente,
          ],
  );

}

  function subir(indice: number) {
    if (indice === 0) {
      return;
    }
    const copia = [...componentesSeleccionados];
    [copia[indice - 1], copia[indice]] = [copia[indice], copia[indice - 1]];
    setComponentesSeleccionados(copia);
  }

  function bajar(indice: number) {
    if (indice === componentesSeleccionados.length - 1) {
      return;
    }
    const copia = [...componentesSeleccionados];
    [copia[indice + 1], copia[indice]] = [copia[indice], copia[indice + 1]];
    setComponentesSeleccionados(copia);
  }

  const referencia = componentesSeleccionados.join(separador);
  const ejemplo = componentesSeleccionados
    .map((codigo) => COMPONENTES_DISPONIBLES.find((item) => item.codigo === codigo)?.ejemplo ?? "")
    .join(separador);

  return (
    <Box>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Componentes disponibles</Typography>
          <FormGroup>
            {COMPONENTES_DISPONIBLES.map((componente) => (
              <FormControlLabel
                key={componente.codigo}
                control={
                  <Checkbox
                    checked={componentesSeleccionados.includes(componente.codigo)}
                    onChange={() => toggleComponente(componente)}
                  />
                }
                label={componente.codigo}
              />
            ))}
          </FormGroup>
        </CardContent>
      </Card>
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Orden</Typography>
          {componentesSeleccionados.map((componente, indice) => (
            <Box key={componente.codigo} sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Typography sx={{ flexGrow: 1 }}>{indice + 1}. {componente.codigo}</Typography>
              <IconButton onClick={() => subir(indice)} disabled={indice === 0}>
                <KeyboardArrowUpIcon />
              </IconButton>
              <IconButton
                onClick={() => bajar(indice)}
                disabled={indice === componentesSeleccionados.length - 1}
              >
                <KeyboardArrowDownIcon />
              </IconButton>
            </Box>
          ))}
        </CardContent>
      </Card>
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography gutterBottom>Separador</Typography>
          <Select value={separador} size="small" onChange={(e) => setSeparador(e.target.value)}>
            <MenuItem value="-">-</MenuItem>
            <MenuItem value="_">_</MenuItem>
            <MenuItem value="/">/</MenuItem>
            <MenuItem value=".">.</MenuItem>
            <MenuItem value="">Sin separador</MenuItem>
          </Select>
        </CardContent>
      </Card>
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="subtitle2">Referencia</Typography>
          <Typography sx={{ mb: 2, fontFamily: "monospace" }}>{referencia}</Typography>
          <Typography variant="subtitle2">Ejemplo</Typography>
          <Typography sx={{ fontWeight: 700, fontFamily: "monospace" }}>{ejemplo}</Typography>
        </CardContent>
      </Card>
      <Button variant="contained" sx={{ mt: 3 }}>Guardar Configuración</Button>
    </Box>
  );
}