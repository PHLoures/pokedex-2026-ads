import db from "@/lib/db";

const POR_PAGINA = 20;

export async function GET(request) {
  let parametros = request.nextUrl.searchParams;
  let geracao = Number(parametros.get("geracao") || 1);
  let pagina = Number(parametros.get("pagina") || 1);

  let [contagem] = await db.query("SELECT COUNT(*) AS total FROM pokemon WHERE geracao = ?", [geracao]);
  let total = contagem[0].total;
  let totalPaginas = Math.ceil(total / POR_PAGINA);

  let inicio = (pagina - 1) * POR_PAGINA;

  let [pokemons] = await db.query(
    "SELECT * FROM pokemon WHERE geracao = ? ORDER BY numero LIMIT ? OFFSET ?",
    [geracao, POR_PAGINA, inicio]
  );

  return Response.json({ pokemon: pokemons, pagina: pagina, totalPaginas: totalPaginas, total: total });
}
