import { supabase } from './supabaseClient.js'

export async function getCommentsByPostId(postId) {
  const { data, error } = await supabase
    .from('comment')
    .select(`
      *,
      users!comment_author_id_fkey (
        id,
        login_id,
        nickname
      )
    `)
    .eq('post_id', postId)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function createComment({ post_id, author_id, content, parent_comment_id = null }) {
  const { data, error } = await supabase
    .from('comment')
    .insert([{ post_id, author_id, content, parent_comment_id }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateComment(commentId, updates) {
  const { data, error } = await supabase
    .from('comment')
    .update(updates)
    .eq('id', commentId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteComment(commentId) {
  const { error } = await supabase
    .from('comment')
    .delete()
    .eq('id', commentId)

  if (error) throw error
  return true
}