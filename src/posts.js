import { supabase } from './supabaseClient.js'

export async function getPosts() {
  const { data, error } = await supabase
    .from('post')
    .select(`
      *,
      users!post_author_id_fkey (
        id,
        login_id,
        nickname
      )
    `)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getPostById(postId) {
  const { data, error } = await supabase
    .from('post')
    .select(`
      *,
      users!post_author_id_fkey (
        id,
        login_id,
        nickname
      )
    `)
    .eq('id', postId)
    .single()

  if (error) throw error
  return data
}

export async function createPost({ author_id, title, content }) {
  const { data, error } = await supabase
    .from('post')
    .insert([{ author_id, title, content }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updatePost(postId, updates) {
  const { data, error } = await supabase
    .from('post')
    .update(updates)
    .eq('id', postId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deletePost(postId) {
  const { error } = await supabase
    .from('post')
    .delete()
    .eq('id', postId)

  if (error) throw error
  return true
}

export async function increasePostViewCount(postId, currentViewCount) {
  const { data, error } = await supabase
    .from('post')
    .update({ view_count: currentViewCount + 1 })
    .eq('id', postId)
    .select()
    .single()

  if (error) throw error
  return data
}