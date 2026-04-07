import { supabase } from './supabaseClient.js'

export async function likePost({ post_id, user_id }) {
  const { data, error } = await supabase
    .from('post_like')
    .insert([{ post_id, user_id }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function unlikePost({ post_id, user_id }) {
  const { error } = await supabase
    .from('post_like')
    .delete()
    .eq('post_id', post_id)
    .eq('user_id', user_id)

  if (error) throw error
  return true
}

export async function likeComment({ comment_id, user_id }) {
  const { data, error } = await supabase
    .from('comment_like')
    .insert([{ comment_id, user_id }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function unlikeComment({ comment_id, user_id }) {
  const { error } = await supabase
    .from('comment_like')
    .delete()
    .eq('comment_id', comment_id)
    .eq('user_id', user_id)

  if (error) throw error
  return true
}