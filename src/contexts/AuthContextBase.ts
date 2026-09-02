import { createContext } from "react"
import type { UsuarioLogin } from "../models/UsuarioLogin"

export interface AuthContextProps {
	usuario: UsuarioLogin
	handleLogin(usuario: UsuarioLogin): Promise<void>
	atualizarUsuario(usuario: UsuarioLogin): void
	handleLogout(): void
	isLoading: boolean
}

export const AuthContext = createContext({} as AuthContextProps)
