import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AuthContext } from "../../../contexts/AuthContextBase"
import { atualizar, buscar, cadastrar } from "../../../services/Service"
import type { Categoria } from "../../../models/Categoria"

function FormCategoria() {
	const navigate = useNavigate()
	const { id } = useParams<{ id: string }>()

	const { usuario, handleLogout } = useContext(AuthContext)
	const token = usuario.token

	const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
	const [isLoading, setIsLoading] = useState(false)

	useEffect(() => {
		if (id !== undefined) {
			buscarPorId(id)
		}
	}, [id])

	async function buscarPorId(id: string) {
		try {
			await buscar(`/categorias/${id}`, setCategoria, {
				headers: { Authorization: token },
			})
		} catch (error: any) {
			if (error.toString().includes("401")) {
				handleLogout()
			}
		}
	}

	function atualizarEstado(e: React.ChangeEvent<HTMLInputElement>) {
		setCategoria({
			...categoria,
			[e.target.name]: e.target.value,
		})
	}

	async function gerarNovaCategoria(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault()
		setIsLoading(true)

		try {
			if (id !== undefined) {
				await atualizar("/categorias", categoria, setCategoria, {
					headers: { Authorization: token },
				})
				alert("Categoria atualizada com sucesso!")
			} else {
				await cadastrar("/categorias", categoria, setCategoria, {
					headers: { Authorization: token },
				})
				alert("Categoria cadastrada com sucesso!")
			}
			navigate("/categorias")
		} catch (error: any) {
			if (error.toString().includes("401")) {
				handleLogout()
			} else {
				alert("Erro ao salvar a categoria!")
			}
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div className="container flex flex-col items-center justify-center px-2 pt-4 mx-auto">
			<h1 className="my-8 text-3xl text-center md:text-4xl">
				{id !== undefined ? "Editar" : "Cadastrar"} Categoria
			</h1>

			<form
				onSubmit={gerarNovaCategoria}
				className="flex flex-col w-full max-w-md gap-4 px-2 md:max-w-1/2"
			>
				<div className="flex flex-col gap-2 ">
					<label htmlFor="tipo">Categoria</label>
					<input
						type="text"
						placeholder="Categoria"
						id="tipo"
						name="tipo"
						value={categoria.tipo || ""}
						onChange={atualizarEstado}
						className="p-2 text-base bg-white border-2 rounded border-slate-700 utral-800 md:text-lg"
						required
					/>
				</div>
				<button
					className="flex justify-center w-full py-2 mx-auto text-base rounded text-slate-100 bg-slate-400 hover:bg-slate-800 md:w-1/2 md:text-lg"
					type="submit"
					disabled={isLoading}
				>
					{isLoading ? (
						<span>Salvando...</span>
					) : (
						<span>{id !== undefined ? "Atualizar" : "Cadastrar"}</span>
					)}
				</button>
			</form>
		</div>
	)
}

export default FormCategoria