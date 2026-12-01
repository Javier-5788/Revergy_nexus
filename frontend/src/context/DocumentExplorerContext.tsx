import {
  createContext,
  useContext,
  useState,
} from "react";

type DocumentExplorerContextType = {
  filtroHito: string | null;
  filtroInfraestructura: string | null;
  filtroCategoria: string | null;
  filtroTipo: string | null;
  filtroChrono: string | null;

  seleccionarHito: (
    value: string,
  ) => void;

  seleccionarInfraestructura: (
    value: string,
  ) => void;

  seleccionarCategoria: (
    value: string,
  ) => void;

  seleccionarTipo: (
    value: string,
  ) => void;

  seleccionarChrono: (
    value: string,
  ) => void;

  limpiarFiltros: () => void;
};

const DocumentExplorerContext =
  createContext<
    DocumentExplorerContextType | undefined
  >(undefined);

export function DocumentExplorerProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [
    filtroHito,
    setFiltroHito,
  ] = useState<
    string | null
  >(null);

  const [
    filtroInfraestructura,
    setFiltroInfraestructura,
  ] = useState<
    string | null
  >(null);

  const [
    filtroCategoria,
    setFiltroCategoria,
  ] = useState<
    string | null
  >(null);

  const [
    filtroTipo,
    setFiltroTipo,
  ] = useState<
    string | null
  >(null);

  const [
    filtroChrono,
    setFiltroChrono,
  ] = useState<
    string | null
  >(null);

  function limpiarFiltros() {

    setFiltroHito(
      null,
    );

    setFiltroInfraestructura(
      null,
    );

    setFiltroCategoria(
      null,
    );

    setFiltroTipo(
      null,
    );

    setFiltroChrono(
      null,
    );

  }

  function seleccionarHito(
    valor: string,
  ) {
    limpiarFiltros();
    setFiltroHito(valor);
  }

  function seleccionarInfraestructura(
    valor: string,
  ) {
    limpiarFiltros();
    setFiltroInfraestructura(valor);
  }

  function seleccionarCategoria(
    valor: string,
  ) {
    limpiarFiltros();
    setFiltroCategoria(valor);
  }

  function seleccionarTipo(
    valor: string,
  ) {
    limpiarFiltros();
    setFiltroTipo(valor);
  }

  function seleccionarChrono(
    valor: string,
  ) {
    limpiarFiltros();
    setFiltroChrono(valor);
  }

  return (

    <DocumentExplorerContext.Provider
      value={{
        filtroHito,
        filtroInfraestructura,
        filtroCategoria,
        filtroTipo,
        filtroChrono,

        seleccionarHito,
        seleccionarInfraestructura,
        seleccionarCategoria,
        seleccionarTipo,
        seleccionarChrono,

        limpiarFiltros,
      }}
    >

      {children}

    </DocumentExplorerContext.Provider>

  );

}

export function useDocumentExplorer() {

  const context =
    useContext(
      DocumentExplorerContext,
    );

  if (!context) {

    throw new Error(
      "useDocumentExplorer debe utilizarse dentro de DocumentExplorerProvider",
    );

  }

  return context;

}