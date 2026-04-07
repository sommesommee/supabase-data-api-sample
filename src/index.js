import { getUsers, createUser } from './users.js'
import { getPosts, createPost, getPostById } from './posts.js'
import { getCommentsByPostId, createComment } from './comments.js'
import { getTags, createTag, addTagToPost } from './tags.js'
import { likePost } from './likes.js'

async function main() {
  try {
    console.log('=== users 조회 ===')
    const users = await getUsers()
    console.log(users)

    console.log('=== posts 조회 ===')
    const posts = await getPosts()
    console.log(posts)

    // 샘플 user 생성
    const newUser = await createUser({
      login_id: `user_${Date.now()}`,
      password: '1234',
      nickname: `nick_${Date.now()}`,
      status: 'ACTIVE'
    })
    console.log('생성된 user:', newUser)

    // post 생성
    const newPost = await createPost({
      author_id: newUser.id,
      title: '새 게시글',
      content: 'Supabase 테스트 게시글입니다.'
    })
    console.log('생성된 post:', newPost)

    // comment 생성
    const newComment = await createComment({
      post_id: newPost.id,
      author_id: newUser.id,
      content: '테스트 댓글입니다.'
    })
    console.log('생성된 comment:', newComment)

    // tag 생성
    const newTag = await createTag(`tag_${Date.now()}`)
    console.log('생성된 tag:', newTag)

    // post-tag 연결
    const postTag = await addTagToPost({
      post_id: newPost.id,
      tag_id: newTag.id
    })
    console.log('연결된 post_tag:', postTag)

    // post 좋아요
    const postLike = await likePost({
      post_id: newPost.id,
      user_id: newUser.id
    })
    console.log('생성된 post_like:', postLike)

    // 단건 조회
    const postDetail = await getPostById(newPost.id)
    console.log('post 상세:', postDetail)

    // 댓글 조회
    const comments = await getCommentsByPostId(newPost.id)
    console.log('댓글 목록:', comments)

    // 태그 조회
    const tags = await getTags()
    console.log('전체 태그:', tags)
  } catch (error) {
    console.error('에러 발생:')
    console.error(error)
  }
}

main()