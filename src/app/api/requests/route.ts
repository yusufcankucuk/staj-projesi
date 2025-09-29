import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { uploadFileToS3 } from '@/lib/s3'

export async function GET() {
  try {
    const { data: requests, error } = await supabaseAdmin
      .from('requests')
      .select(`
        *,
        users:user_id (
          id,
          email,
          full_name
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(requests)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch requests' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const file = formData.get('file') as File | null
    const userId = formData.get('userId') as string

    if (!title || !description || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    let fileUrl: string | null = null

    if (file && file.size > 0) {
      const fileExtension = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExtension}`
      fileUrl = await uploadFileToS3(file, fileName)
    }

    const { data, error } = await supabaseAdmin
      .from('requests')
      .insert({
        title,
        description,
        file_url: fileUrl,
        user_id: userId
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create request' }, { status: 500 })
  }
}

