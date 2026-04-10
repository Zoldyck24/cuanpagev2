"use client"

import * as React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  name: string
  email: string
  whatsapp?: string
  role: "admin" | "customer"
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (data: SignupData) => Promise<void>
  logout: () => void
}

interface SignupData {
  name: string
  email: string
  whatsapp: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("cuanpage_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate login - in production, this would hit an API
    setIsLoading(true)
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))
    
    // Role logic: admin@cuanpage.com → admin, else → customer
    const isAdmin = email === "admin@cuanpage.com"
    
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: isAdmin ? "Admin CuanPage" : email.split("@")[0],
      email,
      role: isAdmin ? "admin" : "customer",
    }
    
    setUser(userData)
    localStorage.setItem("cuanpage_user", JSON.stringify(userData))
    setIsLoading(false)
    
    // Redirect based on role
    if (isAdmin) {
      router.push("/admin")
    } else {
      router.push("/dashboard")
    }
  }

  const signup = async (data: SignupData) => {
    setIsLoading(true)
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))
    
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      whatsapp: data.whatsapp,
      role: "customer",
    }
    
    setUser(userData)
    localStorage.setItem("cuanpage_user", JSON.stringify(userData))
    setIsLoading(false)
    
    router.push("/dashboard")
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("cuanpage_user")
    router.push("/")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
