import { MinusIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react"
import type { ItemCarrinho } from "../../../contexts/CartContextBase"

interface CardCartProps {
    item: ItemCarrinho
    aumentar: (id: number) => void
    diminuir: (id: number) => void
    remover: (id: number) => void
}

function CardCart({ item, aumentar, diminuir, remover }: CardCartProps) {
    const { produto, quantidade } = item
    const id = produto.id as number

    return (
        <div className='flex gap-4 bg-white rounded-lg p-4 shadow-sm border border-gray-200'>
            {/* Imagem do Produto */}
            <div className='w-32 h-32 shrink-0 bg-gray-50 rounded-lg p-2 flex items-center justify-center'>
                <img
                    src={produto.foto}
                    className='max-h-full max-w-full object-contain' 
                    alt={produto.nome}
                />
            </div>

            {/* Informações do Produto */}
            <div className='grow flex flex-col justify-between'>
                <div>
                    <h3 className='font-semibold text-gray-800 mb-1'>
                        {produto.nome}
                    </h3>
                    <p className='text-sm text-gray-500 mb-2'>
                        Categoria: {produto.categoria.tipo}
                    </p>
                    <p className='text-xl font-bold text-blue-600'>
                        {produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </p>
                </div>

                {/* Controles de Quantidade */}
                <div className='flex items-center gap-4 mt-3'>
                    <div className='flex items-center gap-2 border border-gray-300 rounded-lg'>
                        <button 
                            onClick={() => diminuir(id)}
                            className='p-2 hover:bg-gray-100 rounded-l-lg transition-colors'
                        >
                            <MinusIcon size={20} className="text-gray-600" />
                        </button>
                        
                        <span className='px-4 font-semibold text-gray-800 min-w-10 text-center'>
                            {quantidade}
                        </span>
                        
                        <button 
                            onClick={() => aumentar(id)}
                            className='p-2 hover:bg-gray-100 rounded-r-lg transition-colors'
                        >
                            <PlusIcon size={20} className="text-gray-600" />
                        </button>
                    </div>

                    <button 
                        onClick={() => remover(id)}
                        className='p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors'
                        title="Remover produto"
                    >
                        <TrashIcon size={20} />
                    </button>
                </div>
            </div>

            {/* Subtotal */}
            <div className='flex flex-col items-end justify-between'>
                <p className='text-lg font-bold text-gray-800'>
                    {(produto.preco * quantidade).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </p>
            </div>
        </div>
    )
}

export default CardCart
