export interface Request {
  id: string
  title: string
  description: string
  file_url?: string
  created_at: string
  user_id: string
}

export interface CreateRequestData {
  title: string
  description: string
  file?: File
}

export interface User {
  id: string
  email: string
  full_name?: string
  created_at?: string
}

export interface Admin {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'super_admin'
  is_active: boolean
  created_at: string
  last_login?: string
}

export interface AdminLoginData {
  email: string
  password: string
}

