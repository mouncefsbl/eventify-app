import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setUser(JSON.parse(userData))
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setIsAuthenticated(false)
    navigate('/')
  }

  return (
    <nav style={{ 
      padding: 12, 
      borderBottom: '1px solid #eee',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        {/* Ces liens s'affichent seulement si user est connecté */}
        {isAuthenticated && (
          <>
            <Link to="/" style={{ marginRight: 12 }}>Home</Link>
            <Link to="/organizer" style={{ marginRight: 12 }}>Organizer</Link>
            <Link to="/admin">Admin</Link>
          </>
        )}
      </div>
      
      <div>
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span>Bonjour, {user?.name}</span>
            <button 
              onClick={handleLogout}
              style={{
                padding: '4px 8px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer'
              }}
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <div>
            <Link to="/login" style={{ marginRight: 12 }}>Connexion</Link>
            <Link to="/register">Inscription</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
