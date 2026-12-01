'use client'
import { useEffect, useState } from "react";
import Link from 'next/link'
import { useRouter } from "next/navigation";

export default function Usuario() {
    let [nome, setNome] = useState(null)

    let router = useRouter()

    useEffect(()=>{
        async function getNome(){
            setNome(localStorage.getItem("nome"))
        }
        getNome()
    },[])

    function sair() {
        localStorage.removeItem("token")
        localStorage.removeItem("nome")
        router.push("/login")
    }

    if (!nome) {
        return (
            <li className="ml-auto">
                <Link href="/login">Entrar</Link>
            </li>
        )
    }

    return (
        <li className="ml-auto flex gap-3">
            <span>Olá, {nome}</span>
            <button className="cursor-pointer underline" onClick={sair}>Sair</button>
        </li>
    )
}
