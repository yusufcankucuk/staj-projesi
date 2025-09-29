'use client'

import React, { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Request } from '@/types'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function HomePage() {
  const [requests, setRequests] = useState<Request[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    try {
      const response = await fetch('/api/requests')
      if (!response.ok) {
        throw new Error('Failed to fetch requests')
      }
      const data = await response.json()
      setRequests(data)
    } catch (err) {
      setError('Failed to load requests')
    } finally {
      setLoading(false)
    }
  }

  const deleteRequest = async (requestId: string) => {
    if (!confirm('Are you sure you want to delete this request?')) {
      return
    }

    try {
      const response = await fetch(`/api/requests/${requestId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete request')
      }

      setRequests(requests.filter(request => request.id !== requestId))
    } catch (err) {
      setError('Failed to delete request')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="text-center">Loading...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-4xl font-bold text-white mb-4">All Requests</h1>
            <p className="text-white/80 text-lg mb-6">Manage and track all your requests in one place</p>
            {user && (
              <Link
                href="/requests/new"
                className="btn-primary inline-flex items-center text-sm font-medium animate-slide-in-right"
              >
                ✨ Create New Request
              </Link>
            )}
          </div>

          {error && (
            <div className="card p-4 mb-6 border-l-4 border-red-500 bg-red-50/90 animate-fade-in-up">
              <div className="flex items-center">
                <span className="text-red-500 text-xl mr-3">⚠️</span>
                <span className="text-red-700 font-medium">{error}</span>
              </div>
            </div>
          )}

          {!user && (
            <div className="card p-6 mb-6 border-l-4 border-blue-500 bg-blue-50/90 animate-fade-in-up">
              <div className="flex items-center">
                <span className="text-blue-500 text-xl mr-3">ℹ️</span>
                <span className="text-blue-700 font-medium">Please sign in to create requests or view full details.</span>
              </div>
            </div>
          )}

          {requests.length === 0 ? (
            <div className="text-center py-16 animate-fade-in-up">
              <div className="text-6xl mb-4">📋</div>
              <div className="text-2xl font-semibold text-white mb-4">No requests found</div>
              <p className="text-white/70 mb-8">Get started by creating your first request</p>
              {user && (
                <Link
                  href="/requests/new"
                  className="btn-primary inline-flex items-center text-sm font-medium"
                >
                  ✨ Create the first request
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {requests.map((request, index) => (
                <div key={request.id} className="card p-6 animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
                      {request.title}
                    </h3>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      #{index + 1}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">{request.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      📅 {new Date(request.created_at).toLocaleDateString()}
                    </span>
                    <span className="flex items-center">
                      👤 {request.user_id || 'Unknown User'}
                    </span>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    {request.file_url && (
                      <a
                        href={request.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary w-full text-center inline-flex items-center justify-center text-sm font-medium"
                      >
                        📎 View File
                      </a>
                    )}
                    
                    {user && (
                      <button
                        onClick={() => deleteRequest(request.id)}
                        className="w-full px-4 py-2 bg-red-500/80 hover:bg-red-600/90 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center"
                      >
                        🗑️ Delete Request
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}