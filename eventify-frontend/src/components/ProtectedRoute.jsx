import React from "react"
import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    alert("Veuillez vous connecter d'abord")
    return <Navigate to="/login" />
  }
  return children
}
