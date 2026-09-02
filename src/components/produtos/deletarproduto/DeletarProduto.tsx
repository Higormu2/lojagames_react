import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AuthContext } from "../../../contexts/AuthContextBase"
import type { Produto } from "../../../models/Produto"
import { buscar, deletar } from "../../../services/Service"

function DeletarProduto() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const { usuario } = useContext(AuthContext)
    const [produto, setProduto] = useState<Produto>({} as Produto)
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (id) {
            buscar(`/produtos/${id}`, setProduto, {
                headers: { Authorization: usuario.token },
            }).catch(() => alert("Erro ao carregar o produto!"))
        }
    }, [id, usuario.token])

    async function deletarProduto() {
        setIsLoading(true)
        try {
            await deletar(`/produtos/${id}`, {
                headers: { Authorization: usuario.token },
            })
            alert("Produto apagado com sucesso!")
            navigate("/produtos")
        } catch {
            alert("Erro ao apagar o produto!")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className='container w-full max-w-md mx-auto px-4 pt-20 md:pt-6'>
            <h1 className='text-3xl md:text-4xl text-center py-4'>Deletar Produto</h1>
            <p className='text-center font-semibold mb-4 text-base md:text-lg'>
                Você tem certeza de que deseja apagar o produto a seguir?</p>
            <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>
                <header
                    className='py-2 px-4 md:px-6 bg-slate-600 text-white font-bold text-lg md:text-2xl'>
                    Produto
                </header>
                <p className='p-4 md:p-8 text-xl md:text-3xl bg-white h-full'>{produto.nome}</p>
                <div className="flex flex-row">
                    <button
                        onClick={() => navigate("/produtos")}
                        className='text-slate-100 bg-red-500 hover:bg-red-700 w-full py-2 text-base md:text-lg'
                    >
                        Não
                    </button>
                    <button
                        onClick={deletarProduto}
                        disabled={isLoading}
                        className='w-full text-slate-100 bg-teal-600 hover:bg-teal-800 flex items-center justify-center text-base md:text-lg'
                    >
                        <span>{isLoading ? "Apagando..." : "Sim"}</span>
                    </button>
                </div>
            </div>
        </div>
    )
}
export default DeletarProduto
