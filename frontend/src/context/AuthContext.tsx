import { createContext, useContext, useState, type ReactNode } from 'react'

interface User {
  username: string
  role: 'admin' | 'user'
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo credentials
const DEMO_CREDENTIALS = {
  admin: { username: 'admin', password: 'admin123', role: 'admin' as const },
  user: { username: 'user', password: 'user123', role: 'user' as const },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('sentinel-user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (username: string, password: string): boolean => {
    // Check demo credentials
    const cred = Object.values(DEMO_CREDENTIALS).find(
      c => c.username === username && c.password === password
    )

    if (cred) {
      const userData = { username: cred.username, role: cred.role }
      setUser(userData)
      localStorage.setItem('sentinel-user', JSON.stringify(userData))
      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('sentinel-user')
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
