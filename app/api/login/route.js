import db from "@/lib/db";
import bcrypt from "bcryptjs";
import { gerarToken } from "@/lib/auth";

export async function POST(request) {
  let dados = await request.json();

  let [usuarios] = await db.query("SELECT * FROM usuarios WHERE email = ?", [dados.email]);
  let usuario = usuarios[0];

  if (!usuario || !(await bcrypt.compare(dados.senha || "", usuario.senha))) {
    return Response.json({ erro: true, mensagem: "E-mail ou senha incorretos." }, { status: 401 });
  }

  return Response.json({ erro: false, token: gerarToken(usuario), nome: usuario.nome });
}
