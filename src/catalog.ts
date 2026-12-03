/** Um item que a empresa vende ou instala, como aparece no catálogo. */
export type CatalogItem = { code: string; name: string };

/** Dados de demonstração. */
export const CATALOG: CatalogItem[] = [
  { code: "CAM-01", name: "Câmera externa" },
  { code: "CAM-02", name: "Câmera interna" },
  { code: "FON-01", name: "Fonte de alimentação" },
  { code: "CAB-01", name: "Cabo de rede" },
  { code: "INT-01", name: "Interfone" },
  { code: "FEC-01", name: "Fechadura eletrônica" },
];

/**
 * Os itens do catálogo cujo nome contém o termo, sem diferenciar maiúsculas de minúsculas e sem
 * contar os espaços em volta do termo. Um termo com menos de dois caracteres não encontra nada.
 */

export function searchCatalog(term: string): CatalogItem[] {
  const wanted = term.trim().toLowerCase();

  if (wanted.length < 2) return [];
  return CATALOG.filter((item) => item.name.toLowerCase().includes(wanted));
}

