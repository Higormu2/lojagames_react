import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { NumericFormat } from "react-number-format"
import { AuthContext } from "../../../contexts/AuthContextBase"
import { atualizar, buscar, cadastrar } from "../../../services/Service"
import type { Categoria } from "../../../models/Categoria"
import type { Produto } from "../../../models/Produto"

function FormProduto() {
	const navigate = useNavigate()
	const { id } = useParams<{ id: string }>()
	const { usuario } = useContext(AuthContext)
	const token = usuario.token
	const [categorias, setCategorias] = useState<Categoria[]>([])
	const [produto, setProduto] = useState<Produto>({
		nome: "",
		preco: 0,
		foto: "",
		categoria: { id: 0, tipo: "" },
	})
	const [isLoading, setIsLoading] = useState(false)

	useEffect(() => {
		async function carregarDados() {
			try {
				await buscar("/categorias", setCategorias, {
					headers: { Authorization: token },
				})
				if (id) {
					await buscar(`/produtos/${id}`, setProduto, {
						headers: { Authorization: token },
					})
				}
			} catch {
				alert("Erro ao carregar os dados do produto!")
			}
		}

		carregarDados()
	}, [id, token])

	function atualizarEstado(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
		setProduto({
			...produto,
			[e.target.name]: e.target.value,
		})
	}

	async function gerarNovoProduto(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault()
		setIsLoading(true)

		try {
			const salvar = id ? atualizar : cadastrar
			await salvar(id ? "/produtos" : "/produtos", produto, setProduto, {
				headers: { Authorization: usuario.token },
			})
			alert(`Produto ${id ? "atualizado" : "cadastrado"} com sucesso!`)
			navigate("/produtos")
		} catch {
			alert("Erro ao cadastrar o produto!")
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div className="container flex flex-col items-center justify-center mx-auto my-4  md:h-[81vh] px-4 py-12">
			<h1 className="text-3xl md:text-4xl text-center mb-6">
				{id ? "Editar Produto" : "Cadastrar Produto"}
			</h1>

			<form onSubmit={gerarNovoProduto} className="w-full max-w-lg flex flex-col gap-4">
				<div className="flex flex-col gap-2">
					<label htmlFor="nome" className="font-medium">
						Nome do Produto
					</label>
					<input
						type="text"
						placeholder="Insira aqui o nome do Produto"
						name="nome"
						id="nome"
						value={produto.nome}
						onChange={atualizarEstado}
						required
						className="border-2 border-slate-700 rounded p-2 bg-white text-base focus:outline-none focus:ring-2 focus:ring-slate-500"
					/>
				</div>

				<div className="flex flex-col gap-2">
					<label htmlFor="preco" className="font-medium">
						Preço (R$)
					</label>
					<NumericFormat
						id="preco"
						name="preco"
						thousandSeparator="."
						decimalSeparator=","
						decimalScale={2}
						fixedDecimalScale
						allowNegative={false}
						value={produto.preco || undefined}
						onValueChange={({ floatValue }) =>
							setProduto({ ...produto, preco: floatValue ?? 0 })
						}
						prefix="R$ "
						className="border-2 border-slate-700 rounded p-2 bg-white text-base focus:outline-none focus:ring-2 focus:ring-slate-500"
						placeholder="R$ 0,00"
					/>
				</div>

				<div className="flex flex-col gap-2">
					<label htmlFor="foto" className="font-medium">
						Foto do Produto
					</label>
					<input
						type="text"
						placeholder="Adicione aqui a URL da foto do Produto"
						name="foto"
						id="foto"
						value={produto.foto}
						onChange={atualizarEstado}
						required
						className="border-2 border-slate-700 rounded p-2 bg-white text-base focus:outline-none focus:ring-2 focus:ring-slate-500"
					/>
				</div>

				<div className="flex flex-col gap-2">
					<label htmlFor="categoria" className="font-medium">
						Categoria do Produto
					</label>
					<select
						name="categoria"
						id="categoria"
						value={produto.categoria.id || ""}
						onChange={(e) =>
							setProduto({
								...produto,
								categoria: { ...produto.categoria, id: Number(e.target.value) },
							})
						}
						required
						className="p-2 bg-white border-2 rounded border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
					>
						<option value="" disabled>
							Selecione uma Categoria
						</option>
						{categorias.map((categoria) => (
							<option key={categoria.id} value={categoria.id}>
								{categoria.tipo}
							</option>
						))}
					</select>
				</div>

				<button
					className="rounded text-slate-100 bg-slate-400 hover:bg-slate-800 
									w-full py-2 mt-2 flex justify-center items-center text-base transition-colors"
					type="submit"
					disabled={isLoading}
				>
					<span>{isLoading ? "Salvando..." : id ? "Atualizar" : "Cadastrar"}</span>
				</button>
			</form>
		</div>
	)
}

export default FormProduto
