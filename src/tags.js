import { supabase } from './supabaseClient.js'

export async function getTags() {
  const { data, error } = await supabase
    .from('tag')
    .select('*')
    .order('name', { ascending: true })

  if (error) throw error
  return data
}

export async function createTag(name) {
  const { data, error } = await supabase
    .from('tag')
    .insert([{ name }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function addTagToPost({ post_id, tag_id }) {
  const { data, error } = await supabase
    .from('post_tag')
    .insert([{ post_id, tag_id }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function removeTagFromPost({ post_id, tag_id }) {
  const { error } = await supabase
    .from('post_tag')
    .delete()
    .eq('post_id', post_id)
    .eq('tag_id', tag_id)

  if (error) throw error
  return true
}

export async function getTagsByPostId(postId) {
  const { data, error } = await supabase
    .from('post_tag')
    .select(`
      post_id,
      tag:tag_id (
        id,
        name
      )
    `)
    .eq('post_id', postId)

  if (error) throw error
  return data
}