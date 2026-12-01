import jwt from "jsonwebtoken";

const SEGREDO = "pokedex-segredo-do-jwt";

export function gerarToken(usuario) {
  return jwt.sign({ id: usuario.id, nome: usuario.nome }, SEGREDO, { expiresIn: "2h" });
}

export function verificarToken(request) {
  let cabecalho = request.headers.get("Authorization");

  if (!cabecalho) {
    return null;
  }

  let token = cabecalho.replace("Bearer ", "");

  try {
    return jwt.verify(token, SEGREDO);
  } catch {
    return null;
  }
}
