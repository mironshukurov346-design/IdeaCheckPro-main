"use server"

import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function submitFormToSupabase(formData: any) {
  try {
    const { data, error } = await supabase
      .from('submissions')
      .insert([formData])
      .select()

    if (error) {
      console.error("Supabase Error:", error)
      return { success: false, message: error.message }
    }

    return { success: true, data: data }

  } catch (error) {
    console.error("Server Action Error:", error)
    return { success: false, message: "Internal server error" }
  }
}