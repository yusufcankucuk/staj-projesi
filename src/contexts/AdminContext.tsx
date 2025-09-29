'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Admin, AdminLoginData } from '@/types'

interface AdminContextType {
  admin: Admin | null
  loading: boolean
  signIn: (data: AdminLoginData) => Promise<{ success: boolean; error?: string }>
  signOut: () => void
  isAdmin: boolean
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const response = await fetch('/api/admin/me')
        if (response.ok) {
          const adminData = await response.json()
          setAdmin(adminData)
        }
      } catch (error) {
        console.error('Error checking admin status:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAdmin()
  }, [])

  const signIn = async (data: AdminLoginData) => {
    try {
      const response = await fetch('/api/admin/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setAdmin(result.admin)
        return { success: true }
      } else {
        return { success: false, error: result.error || 'Login failed' }
      }
    } catch (error) {
      return { success: false, error: 'Network error' }
    }
  }

  const signOut = async () => {
    try {
      await fetch('/api/admin/signout', {
        method: 'POST',
      })
    } catch (error) {
      console.error('Error signing out:', error)
    } finally {
      setAdmin(null)
    }
  }

  const value = {
    admin,
    loading,
    signIn,
    signOut,
    isAdmin: !!admin,
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}
