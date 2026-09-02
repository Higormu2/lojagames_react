
import { Navigate } from "react-router-dom"
import { AuthContext } from "../../contexts/AuthContextBase"
import { useContext, type ReactNode } from "react"

interface ProtectedRouteProps {
	children: ReactNode
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
	const { usuario } = useContext(AuthContext)

	if (usuario.token === "") {
		return <Navigate to="/" replace />
	}

	return <>{children}</>
}

export default ProtectedRoute