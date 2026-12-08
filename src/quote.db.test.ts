import { Client } from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { publicQuote } from "./quote";

const DATABASE_URL = process.env.DATABASE_URL ?? "postgres://teste:teste@localhost:5435/teste";

describe("publicQuote", () => {
  const db = new Client({ connectionString: DATABASE_URL });

  beforeAll(async () => {
    await db.connect();
    await db.query(`
      CREATE TABLE IF NOT EXISTS quote_item (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        description text NOT NULL,
        quantity integer NOT NULL,
        unit_price numeric(10, 2) NOT NULL
      )
    `);
    await db.query("TRUNCATE quote_item");
    await db.query(`
      INSERT INTO quote_item (description, quantity, unit_price) VALUES
        ('Câmera externa', 2, 85.00),
        ('Fonte de alimentação', 1, 40.00),
        ('Instalação', 1, 120.00)
    `);
  });

  afterAll(async () => {
    await db.end();
  });

  it("mostra os itens e nada do preço", async () => {
    const quote = await publicQuote(db);

    expect(quote.map((item) => item.description)).toEqual([
      "Câmera externa",
      "Fonte de alimentação",
      "Instalação",
    ]);

    expect(quote).toEqual([
      {
        id: expect.any(String),
        description: "Câmera externa",
        quantity: 2,
      },
      {
        id: expect.any(String),
        description: "Fonte de alimentação",
        quantity: 1,
      },
      {
        id: expect.any(String),
        description: "Instalação",
        quantity: 1,
      },
    ]);
  });
});
