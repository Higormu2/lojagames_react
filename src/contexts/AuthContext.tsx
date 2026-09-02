import { useState, type ReactNode } from "react"
import type { UsuarioLogin } from "../models/UsuarioLogin"
import { login } from "../services/Service"
import { AuthContext } from "./AuthContextBase"

interface AuthProviderProps {
	children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
	const [usuario, setUsuario] = useState<UsuarioLogin>({
		id: 0,
		nome: "",
		usuario: "",
		senha: "",
		foto: "",
		token: "",
	})
	const [isLoading, setIsLoading] = useState(false)

	async function handleLogin(usuarioLogin: UsuarioLogin) {
		setIsLoading(true)
		try {
			await login("/usuarios/logar", usuarioLogin, setUsuario)
			setIsLoading(false)
		} catch (error) {
			setIsLoading(false)
			throw error
		}
	}

	function atualizarUsuario(usuarioAtualizado: UsuarioLogin) {
		setUsuario((usuarioAtual) => ({
			...usuarioAtual,
			...usuarioAtualizado,
			token: usuarioAtual.token,
		}))
	}

	function handleLogout() {
		setUsuario({
			id: 0,
			nome: "",
			usuario: "",
			senha: "",
			foto: "",
			token: "",
		})
	}

	return (
		<AuthContext.Provider
			value={{ usuario, handleLogin, handleLogout, atualizarUsuario, isLoading }}
		>
			{children}
		</AuthContext.Provider>
	)
}


