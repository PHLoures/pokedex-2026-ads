'use client'
import { useState } from "react";
import Link from 'next/link'
import { useRouter } from "next/navigation";

export default function LoginPage() {
    let [cadastrando, setCadastrando] = useState(false)
    let [nome, setNome] = useState("")
    let [email, setEmail] = useState("")
    let [senha, setSenha] = useState("")
    let [mensagem, setMensagem] = useState("")

    let router = useRouter()

    async function enviar(evento) {
        evento.preventDefault()

        let endereco = cadastrando ? "/api/cadastro" : "/api/login"

        let resposta = await fetch(endereco, {
            method: "POST",
            body: JSON.stringify({ nome, email, senha })
        })
        let dados = await resposta.json()

        if (dados.erro) {
            setMensagem(dados.mensagem)
            return
        }

        localStorage.setItem("token", dados.token)
        localStorage.setItem("nome", dados.nome)
        router.push("/")
    }

    return (
        <div>
            <ul className="bg-sky-500 text-white flex gap-4 py-3 px-6 font-semibold">
                <li>
                    <Link href="/">Início</Link>
                </li>
            </ul>

            <form onSubmit={enviar} className="max-w-sm mx-auto mt-10 flex flex-col gap-3 px-6">
                <h1 className="text-3xl text-center font-bold mb-4">
                    {cadastrando ? "Criar conta" : "Entrar"}
                </h1>

                {cadastrando && (
                    <input
                        className="border border-sky-800 rounded-xl p-2"
                        placeholder="Nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                )}

                <input
                    className="border border-sky-800 rounded-xl p-2"
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="border border-sky-800 rounded-xl p-2"
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                {mensagem && <p className="text-red-600 text-center">{mensagem}</p>}

                <button className="bg-sky-500 text-white font-semibold py-2 rounded-xl cursor-pointer">
                    {cadastrando ? "Cadastrar" : "Entrar"}
                </button>

                <button
                    type="button"
                    className="underline cursor-pointer text-sm"
                    onClick={() => { setCadastrando(!cadastrando); setMensagem("") }}
                >
                    {cadastrando ? "Já tenho conta" : "Não tenho conta, quero me cadastrar"}
                </button>
            </form>
        </div>
    )
}
