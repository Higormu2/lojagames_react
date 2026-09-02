import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { UserIcon } from "@phosphor-icons/react"
import { AuthContext } from "../../contexts/AuthContextBase"
import type { UsuarioLogin } from "../../models/UsuarioLogin"
import { atualizar, buscar } from "../../services/Service"

function Perfil() {
  const { usuario, atualizarUsuario } = useContext(AuthContext)
  const [perfil, setPerfil] = useState<UsuarioLogin>(usuario)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!usuario.id) return

    buscar(`/usuarios/${usuario.id}`, setPerfil, {
      headers: { Authorization: usuario.token },
    }).catch(() => alert("Erro ao carregar o perfil!"))
  }, [usuario.id, usuario.token])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setPerfil({ ...perfil, [e.target.name]: e.target.value })
  }

  async function salvarPerfil(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    try {
      await atualizar("/usuarios/atualizar", perfil, setPerfil, {
        headers: { Authorization: usuario.token },
      })
      atualizarUsuario(perfil)
      alert("Perfil atualizado com sucesso!")
    } catch {
      alert("Erro ao atualizar o perfil!")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container max-w-2xl px-4 py-8 mx-auto">
      <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm">
        <div className="flex items-center justify-center w-28 h-28 mb-4 overflow-hidden rounded-full bg-slate-300">
          {perfil.foto ? (
            <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} className="object-cover w-full h-full" />
          ) : (
            <UserIcon size={64} weight="bold" className="text-slate-600" />
          )}
        </div>
        <h1 className="mb-6 text-3xl font-bold text-slate-800">Meu Perfil</h1>

        <form onSubmit={salvarPerfil} className="flex flex-col w-full gap-4">
          <label className="flex flex-col gap-1">
            Nome
            <input name="nome" value={perfil.nome || ""} onChange={atualizarEstado} required className="p-2 border-2 rounded border-slate-700" />
          </label>
          <label className="flex flex-col gap-1">
            E-mail
            <input type="email" name="usuario" value={perfil.usuario || ""} onChange={atualizarEstado} required className="p-2 border-2 rounded border-slate-700" />
          </label>
          <label className="flex flex-col gap-1">
            Foto (URL)
            <input name="foto" value={perfil.foto || ""} onChange={atualizarEstado} className="p-2 border-2 rounded border-slate-700" />
          </label>
          <label className="flex flex-col gap-1">
            Data de nascimento
            <input type="date" name="dataNascimento" value={perfil.dataNascimento || ""} onChange={atualizarEstado} required className="p-2 border-2 rounded border-slate-700" />
          </label>
          <label className="flex flex-col gap-1">
            Nova senha
            <input type="password" name="senha" value={perfil.senha || ""} onChange={atualizarEstado} minLength={6} required className="p-2 border-2 rounded border-slate-700" />
          </label>
          <button type="submit" disabled={isLoading} className="w-full py-2 mt-2 text-white rounded bg-teal-600 hover:bg-teal-800">
            {isLoading ? "Salvando..." : "Salvar alterações"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Perfil
