import { useContext } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import DeletarCategoria from "./components/categorias/deletarcategorias/DeletarCategoria"
import FormCategoria from "./components/categorias/formcategoria/FormCategoria"
import ListarCategorias from "./components/categorias/listarcategorias/ListarCategorias"
import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import ProtectedRoute from "./components/rotaprivada/ProtectedRoute"
import { AuthProvider } from "./contexts/AuthContext"
import { AuthContext } from "./contexts/AuthContextBase"
import Cadastro from "./pages/cadastro/Cadastro"
import Home from "./pages/home/Home"
import Login from "./pages/login/Login"
import ListaProdutos from "./components/produtos/listaprodutos/ListaProdutos"
import DeletarProduto from "./components/produtos/deletarproduto/DeletarProduto"
import FormProduto from "./components/produtos/formproduto/FormProduto"
import Cart from "./components/carrinho/cart/Cart"
import { CartProvider } from "./contexts/CartContext"
import Perfil from "./pages/perfil/Perfil"

function AppLayout() {
	const { usuario } = useContext(AuthContext)
	const autenticado = usuario.token !== ""

	return (
		<>
			{autenticado && <Navbar />}
			<div className="flex flex-col min-h-[70vh] bg-slate-200">
				<Routes>
					<Route path="/" element={<Login />} />
					<Route path="/cadastro" element={<Cadastro />} />
					<Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
					<Route path="/produtos" element={<ProtectedRoute><ListaProdutos /></ProtectedRoute>} />
					<Route path="/editarproduto/:id" element={<ProtectedRoute><FormProduto /></ProtectedRoute>} />
					<Route path="/deletarproduto/:id" element={<ProtectedRoute><DeletarProduto /></ProtectedRoute>} />
					<Route path="/carrinho" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
					<Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
					<Route path="/categorias" element={<ProtectedRoute><ListarCategorias /></ProtectedRoute>} />
					<Route path="/cadastrarcategoria" element={<ProtectedRoute><FormCategoria /></ProtectedRoute>} />
					<Route path="/editarcategoria/:id" element={<ProtectedRoute><FormCategoria /></ProtectedRoute>} />
					<Route path="/deletarcategoria/:id" element={<ProtectedRoute><DeletarCategoria /></ProtectedRoute>} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</div>
			{autenticado && <Footer />}
		</>
	)
}

function App() {
	return (
		<AuthProvider>
			<CartProvider>
				<BrowserRouter>
					<AppLayout />
				</BrowserRouter>
			</CartProvider>
		</AuthProvider>
	)
}

export default App