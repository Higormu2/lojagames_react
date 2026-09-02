import { createContext } from "react"
import type { Produto } from "../models/Produto"

export interface ItemCarrinho {
	produto: Produto
	quantidade: number
}

export interface CartContextProps {
	itens: ItemCarrinho[]
	totalItens: number
	total: number
	adicionarProduto(produto: Produto): void
	aumentarQuantidade(id: number): void
	diminuirQuantidade(id: number): void
	removerProduto(id: number): void
}

export const CartContext = createContext({} as CartContextProps)
