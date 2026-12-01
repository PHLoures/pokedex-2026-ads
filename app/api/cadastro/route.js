import db from "@/lib/db";
import bcrypt from "bcryptjs";
import { gerarToken } from "@/lib/auth";

export async function POST(request) {
  let dados = await request.json();

  if (!dados.nome || !dados.email || !dados.senha) {
    return Response.json({ erro: true, mensagem: "Preencha nome, e-mail e senha." }, { status: 400 });
  }

  let [existentes] = await db.query("SELECT id FROM usuarios WHERE email = ?", [dados.email]);

  if (existentes.length > 0) {
    return Response.json({ erro: true, mensagem: "Esse e-mail já está cadastrado." }, { status: 400 });
  }

  let senhaCriptografada = await bcrypt.hash(dados.senha, 10);

  let [resultado] = await db.query(
    "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
    [dados.nome, dados.email, senhaCriptografada]
  );

  let usuario = { id: resultado.insertId, nome: dados.nome };

  return Response.json({ erro: false, token: gerarToken(usuario), nome: usuario.nome });
}
