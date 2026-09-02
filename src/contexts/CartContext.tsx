import { useEffect, useMemo, useState, type ReactNode } from "react"
import { CartContext, type ItemCarrinho } from "./CartContextBase"
import type { Produto } from "../models/Produto"

export function CartProvider({ children }: { children: ReactNode }) {
	const [itens, setItens] = useState<ItemCarrinho[]>(() => {
		const itensSalvos = localStorage.getItem("carrinho")
		return itensSalvos ? JSON.parse(itensSalvos) : []
	})

	useEffect(() => {
		localStorage.setItem("carrinho", JSON.stringify(itens))
	}, [itens])

	function adicionarProduto(produto: Produto) {
		if (produto.id === undefined) return

		setItens((itensAtuais) => {
			const itemExistente = itensAtuais.find((item) => item.produto.id === produto.id)
			if (itemExistente) {
				return itensAtuais.map((item) =>
					item.produto.id === produto.id
						? { ...item, quantidade: item.quantidade + 1 }
						: item
				)
			}
			return [...itensAtuais, { produto, quantidade: 1 }]
		})
	}

	function aumentarQuantidade(id: number) {
		setItens((itensAtuais) => itensAtuais.map((item) =>
			item.produto.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
		))
	}

	function diminuirQuantidade(id: number) {
		setItens((itensAtuais) => itensAtuais.flatMap((item) => {
			if (item.produto.id !== id) return [item]
			return item.quantidade > 1 ? [{ ...item, quantidade: item.quantidade - 1 }] : []
		}))
	}

	function removerProduto(id: number) {
		setItens((itensAtuais) => itensAtuais.filter((item) => item.produto.id !== id))
	}

	const totalItens = useMemo(
		() => itens.reduce((total, item) => total + item.quantidade, 0),
		[itens]
	)
	const total = useMemo(
		() => itens.reduce((totalAtual, item) => totalAtual + item.produto.preco * item.quantidade, 0),
		[itens]
	)

	return (
		<CartContext.Provider value={{ itens, totalItens, total, adicionarProduto, aumentarQuantidade, diminuirQuantidade, removerProduto }}>
			{children}
		</CartContext.Provider>
	)
}

