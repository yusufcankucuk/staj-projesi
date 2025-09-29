import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    console.log('Admin login attempt:', { email, password: '***' })
    const { data: admin, error: adminError } = await supabaseAdmin
      .from('admins')
      .select('*')
      .eq('email', email)
      .eq('is_active', true)
      .single()

    console.log('Admin query result:', { admin: admin ? 'found' : 'not found', error: adminError })

    if (adminError || !admin) {
      console.log('Admin not found or error:', adminError)
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const isValidPassword = await bcrypt.compare(password, admin.password_hash)
    console.log('Password validation:', { isValidPassword, hashLength: admin.password_hash?.length })

    if (!isValidPassword) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    await supabaseAdmin
      .from('admins')
      .update({ last_login: new Date().toISOString() })
      .eq('id', admin.id)

    const { password_hash, ...adminWithoutPassword } = admin

    console.log('Login successful for:', admin.email)

    return NextResponse.json({ 
      admin: adminWithoutPassword,
      message: 'Login successful' 
    })
  } catch (error) {
    console.error('Admin login error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
