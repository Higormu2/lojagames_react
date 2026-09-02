import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../../contexts/AuthContextBase"
import type { Produto } from "../../../models/Produto"
import { buscar } from "../../../services/Service"
import CardProduto from "../cardprodutos/CardProduto"

function ListaProdutos() {
	const [produtos, setProdutos] = useState<Produto[]>([])
	const { usuario } = useContext(AuthContext)

	useEffect(() => {
		buscar("/produtos", setProdutos, {
			headers: { Authorization: usuario.token },
		}).catch(() => alert("Erro ao carregar os produtos!"))
	}, [usuario.token])

	return (
		<>
			<div className="flex justify-center mt-6 md:mt-8">
				<div className="container flex flex-col m-2 md:my-0">
					<div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 mb-4 md:mb-0 p-2 md:p-4">
						{produtos.map((produto) => (
							<CardProduto key={produto.id} produto={produto} />
						))}
					</div>
				</div>
			</div>
		</>
	)
}

export default ListaProdutos
