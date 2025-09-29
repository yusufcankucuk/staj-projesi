'use client'

import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push('/auth/signin')
  }

  return (
    <nav className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gradient animate-fade-in-up">
              📋 Staj Projesi
            </Link>
          </div>
          
          <div className="flex items-center space-x-3">
            {user ? (
              <>
                <Link
                  href="/"
                  className="btn-secondary text-sm font-medium animate-slide-in-right"
                >
                  📊 All Requests
                </Link>
                <Link
                  href="/requests/new"
                  className="btn-primary text-sm font-medium animate-slide-in-right"
                >
                  ✨ New Request
                </Link>
                <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-white/20">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    {user.email}
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-white bg-red-500/80 hover:bg-red-600/90 transition-all duration-300 hover:scale-105"
                  >
                    🚪 Sign Out
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  className="btn-secondary text-sm font-medium animate-slide-in-right"
                >
                  🔑 Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="btn-primary text-sm font-medium animate-slide-in-right"
                >
                  ✨ Sign Up
                </Link>
                <Link
                  href="/admin/signin"
                  className="px-3 py-2 rounded-lg text-sm font-medium text-white bg-purple-500/80 hover:bg-purple-600/90 transition-all duration-300 hover:scale-105 animate-slide-in-right"
                >
                  🛡️ Admin
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

