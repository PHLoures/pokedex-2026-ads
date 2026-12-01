# Pokedex

Projeto feito em [Next.js](https://nextjs.org) para a faculdade. Lista os Pokemon por região, mostra os detalhes de cada um e permite favoritar, com área restrita por login (JWT).

## Funcionalidades

- Listagem dos Pokemon por região (Kanto, Johto, Hoenn...), com paginação de 20 em 20 (botões Anterior e Próximo)
- Tela de detalhes com tipos, imagens, atributos e evoluções, com os dados vindos do banco
- Login e cadastro de usuários com JWT
- Favoritar Pokemon na listagem, salvando no banco de dados (somente usuários logados)
- Página "Favoritos", que lista apenas os favoritados do usuário (somente usuários logados)
- Página "Sobre"

## Como rodar

Precisa do Node e do MySQL instalados.

1. Criar o banco de dados `pokemon` no MySQL e importar o arquivo `pokemon.sql`:

```bash
mysql -uroot -e "CREATE DATABASE pokemon"
mysql -uroot pokemon < pokemon.sql
```

2. Conferir o usuário e a senha do MySQL no arquivo `lib/db.js`.

3. Instalar as dependências e rodar:

```bash
npm install
npm run dev
```

Depois é só abrir [http://localhost:3000](http://localhost:3000) no navegador.

## Tecnologias

- Next.js e React
- Tailwind CSS
- MySQL (banco de dados `pokemon`, com a biblioteca mysql2)
- JWT (biblioteca jsonwebtoken) e senhas criptografadas (bcryptjs)
- API de Pokemon: https://pokemon.danielpimentel.com.br

## Estrutura

```
app
  | page.js                   (listagem com paginação)
  | login/page.jsx            (tela de login e cadastro)
  | sobre/page.jsx            (página Sobre)
  | favoritos/page.jsx        (página Favoritos)
  | pokemon/[id]/page.jsx     (detalhes do Pokemon)
  | api/login/route.js        (API de login, devolve o token JWT)
  | api/cadastro/route.js     (API de cadastro de usuário)
  | api/favoritos/route.js    (API dos favoritos, exige o token JWT)
  | api/pokemon/route.js      (API da listagem paginada)
  | api/pokemon/[numero]/route.js (API que busca um Pokemon no banco)
components
  | CardPokemon.jsx           (card da listagem)
  | FullPokemon.jsx           (tela de detalhes)
  | Usuario.jsx               (Entrar / Olá, nome / Sair no menu)
lib
  | db.js                     (conexão com o banco de dados)
  | auth.js                   (gera e confere o token JWT)
```

As tabelas `usuarios` e `favoritos` são criadas automaticamente no banco `pokemon` na primeira vez que o projeto roda. Cada usuário tem os seus próprios favoritos.
