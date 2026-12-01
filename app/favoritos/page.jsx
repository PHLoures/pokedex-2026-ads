'use client'
import CardPokemon from "@/components/CardPokemon";
import Usuario from "@/components/Usuario";
import { useEffect, useState } from "react";
import Link from 'next/link'
import { useRouter } from "next/navigation";

export default function FavoritosPage() {
    let [favoritos, setFavoritos] = useState([])

    let router = useRouter()

    useEffect(()=>{
        async function getFavoritos(){
            let token = localStorage.getItem("token")
            if (!token) {
                router.push("/login")
                return
            }

            let resposta = await fetch ("/api/favoritos", { headers: { Authorization: "Bearer " + token } })

            if (resposta.status == 401) {
                localStorage.removeItem("token")
                localStorage.removeItem("nome")
                router.push("/login")
                return
            }

            let dados = await resposta.json()
            setFavoritos(dados.favoritos)
        }
        getFavoritos()
    },[router])

    async function onDesfavoritar(pokemon){
        let token = localStorage.getItem("token")
        await fetch("/api/favoritos", { method: "DELETE", headers: { Authorization: "Bearer " + token }, body: JSON.stringify(pokemon) })
        setFavoritos(favoritos.filter( item => item.numero != pokemon.numero))
    }

    function onPokemonClicked(id) {
        router.push(`/pokemon/${id}`)
    }

    return (
        <div>
            <ul className="bg-sky-500 text-white flex gap-4 py-3 px-6 font-semibold flex-wrap">
                <li>
                    <Link href="/">Início</Link>
                </li>
                <li className="underline">
                    <Link href="/favoritos">Favoritos</Link>
                </li>
                <li>
                    <Link href="/sobre">Sobre</Link>
                </li>
                <Usuario />
            </ul>

            <div className="mt-6">
                <h1 className="text-3xl text-center font-bold mb-6">
                    Meus Favoritos
                </h1>

                {favoritos.length == 0 && (
                    <p className="text-center">Você ainda não favoritou nenhum pokemon.</p>
                )}

                <div className="flex gap-4 flex-wrap justify-center px-6 pb-6">
                    {favoritos.map((item) => (
                        <CardPokemon
                            key={'fav_'+item.numero}
                            pokemon={item}
                            onSelected={onPokemonClicked}
                            favorito={true}
                            onFavoritar={onDesfavoritar}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
