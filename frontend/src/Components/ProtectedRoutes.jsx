import { Navigate } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios"

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get("http://localhost:8090/api/users", { withCredentials: true })
        setIsAuth(true)
      } catch (err) {
        setIsAuth(false)
      }
    }
    checkAuth()
  }, [])

  if (isAuth === null) return <div>Loading...</div>
  return isAuth ? children : <Navigate to="/login" />
}

export default ProtectedRoute
