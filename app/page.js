'use client'
import CardPokemon from "@/components/CardPokemon";
import Usuario from "@/components/Usuario";
import { useEffect, useState } from "react";
import Link from 'next/link'
import { useRouter } from "next/navigation";


export default function Home() {
  let [regiao, setRegiao] = useState(1)
  let [regioes, setRegioes] = useState([])

  let [pokemons, setPokemons] = useState([])

  let [pagina, setPagina] = useState(1)
  let [totalPaginas, setTotalPaginas] = useState(1)

  let [favoritos, setFavoritos] = useState([])

  // Irá gerenciar as nossas rotas
  let router = useRouter()

  // executa uma unica vez durante a amontagem do componente
  useEffect(()=>{
    async function getRegioes(){
      let resposta = await fetch ("https://pokemon.danielpimentel.com.br/v1/regioes")
      let dados = await resposta.json()
      console.log(dados)
      setRegioes(dados.regioes)
    }
    getRegioes()
  },[])

  useEffect(()=>{
    async function getFavoritos(){
      let token = localStorage.getItem("token")
      if (!token) return

      let resposta = await fetch ("/api/favoritos", { headers: { Authorization: "Bearer " + token } })
      if (resposta.status == 401) return

      let dados = await resposta.json()
      setFavoritos(dados.favoritos.map((item) => item.numero))
    }
    getFavoritos()
  },[])

  // chama toda vez que variavel região ou a página é alterada
  useEffect(()=>{
    async function getPokemons(){
      let resposta = await fetch (`/api/pokemon?geracao=${regiao}&pagina=${pagina}`)
      let dados = await resposta.json()
      setPokemons(dados.pokemon)
      setTotalPaginas(dados.totalPaginas)
    }
    getPokemons()
  }, [regiao, pagina])

  function trocarRegiao(id) {
    setRegiao(id)
    setPagina(1)
  }


  function onRemove(numeroPokemon){
    let pokemonsUpdateList = pokemons.filter( item => item.numero != numeroPokemon)
    
    setPokemons(pokemonsUpdateList)
  }

  async function onFavoritar(pokemon){
    let token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    let headers = { Authorization: "Bearer " + token }

    if (favoritos.includes(pokemon.numero)) {
      await fetch("/api/favoritos", { method: "DELETE", headers, body: JSON.stringify(pokemon) })
      setFavoritos(favoritos.filter( numero => numero != pokemon.numero))
    } else {
      await fetch("/api/favoritos", { method: "POST", headers, body: JSON.stringify(pokemon) })
      setFavoritos([...favoritos, pokemon.numero])
    }
  }

  function onPokemonClicked(id) {
    // Leva para outra rota, semelhante ao Link
    router.push(`/pokemon/${id}`)
  }

// map aplica uma operação ou funcao para todos os elementos de um conjunto 
// SPA - Single Page Application
  return (
    <div >
      <ul className="bg-sky-500 text-white flex gap-4 py-3 px-6 font-semibold flex-wrap">
        {regioes.map((item)=>(
          <li 
            key={'reg_'+item.id}
            className="cursor-pointer capitalize hover:text-red-700 transition-all duration-300"
            onClick={() => trocarRegiao(item.id)}
          >
            {item.nome}
          </li>
        ))}
        <li>
          <Link href="/favoritos">Favoritos</Link>
        </li>
        <li>
          <Link href="/sobre">Sobre</Link>
        </li>
        <Usuario />
      </ul>

      <div className="mt-6">
        <h1 className="text-3xl text-center font-bold mb-6">
          Pokedex
        </h1>

        <div className="flex gap-4 flex-wrap justify-center px-6 pb-6">
          {pokemons.map((item) => (
            <CardPokemon key={
              'poke_'+item.numero} pokemon={item} onRemove={onRemove} onSelected={onPokemonClicked}
              favorito={favoritos.includes(item.numero)} onFavoritar={onFavoritar}
            />
          ))}
        </div>

        <div className="flex gap-4 justify-center items-center pb-10">
          {pagina > 1 && (
            <button className="bg-sky-500 text-white py-1 px-4 rounded-2xl cursor-pointer" onClick={() => setPagina(pagina - 1)}>
              Anterior
            </button>
          )}

          <span>Página {pagina} de {totalPaginas}</span>

          {pagina < totalPaginas && (
            <button className="bg-sky-500 text-white py-1 px-4 rounded-2xl cursor-pointer" onClick={() => setPagina(pagina + 1)}>
              Próximo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
