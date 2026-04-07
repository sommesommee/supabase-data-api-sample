import { supabase } from './supabaseClient.js'

export async function getUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getUserByLoginId(loginId) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('login_id', loginId)
    .single()

  if (error) throw error
  return data
}

export async function createUser({ login_id, password, nickname, status = 'ACTIVE' }) {
  const { data, error } = await supabase
    .from('users')
    .insert([{ login_id, password, nickname, status }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateUser(id, updates) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteUser(id) {
  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', id)

  if (error) throw error
  return true
}