import db from "@/lib/db";
import { verificarToken } from "@/lib/auth";

function naoAutorizado() {
  return Response.json({ erro: true, mensagem: "Faça login para continuar." }, { status: 401 });
}

export async function GET(request) {
  let usuario = verificarToken(request);
  if (!usuario) return naoAutorizado();

  let [favoritos] = await db.query(
    "SELECT pokemon.* FROM pokemon JOIN favoritos ON favoritos.numero = pokemon.numero WHERE favoritos.usuario_id = ? ORDER BY pokemon.numero",
    [usuario.id]
  );

  return Response.json({ favoritos: favoritos });
}

export async function POST(request) {
  let usuario = verificarToken(request);
  if (!usuario) return naoAutorizado();

  let pokemon = await request.json();

  await db.query("INSERT IGNORE INTO favoritos (usuario_id, numero) VALUES (?, ?)", [usuario.id, pokemon.numero]);

  return Response.json({ erro: false });
}

export async function DELETE(request) {
  let usuario = verificarToken(request);
  if (!usuario) return naoAutorizado();

  let pokemon = await request.json();

  await db.query("DELETE FROM favoritos WHERE usuario_id = ? AND numero = ?", [usuario.id, pokemon.numero]);

  return Response.json({ erro: false });
}
