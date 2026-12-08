import { describe, expect, it } from "vitest";
import { searchCatalog } from "./catalog";

const names = (term: string) => searchCatalog(term).map((item) => item.name);

describe("searchCatalog", () => {
  it("encontra os itens cujo nome contém o termo", () => {
    expect(names("câmera")).toEqual(["Câmera externa", "Câmera interna"]);
  });

  it("não diferencia maiúsculas de minúsculas", () => {
    expect(names("CABO")).toEqual(["Cabo de rede"]);
  });

  it("não conta os espaços em volta do termo", () => {
    expect(names("  fonte ")).toEqual(["Fonte de alimentação"]);
  });

  it("não encontra nada com menos de dois caracteres", () => {
    expect(names("c")).toEqual([]);
    expect(names("")).toEqual([]);
  });

  it("não encontra nada quando a busca contém apenas espaços", () => {
    expect(names("   ")).toEqual([]);
  });
  it("não encontra nada quando a busca contém uma letra entre espaços", () => {
    expect(names(" c ")).toEqual([]);
  });

});
