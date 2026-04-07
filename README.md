# Supabase Data API Sample

Supabase JavaScript SDK(`@supabase/supabase-js`)를 사용하여 데이터베이스 CRUD 작업을 수행하는 예제 프로젝트입니다.
스터디 그룹원들이 Supabase API 사용법을 익히기 위한 학습용 샘플 코드입니다.

## 프로젝트 구조

```
supabase-data-api-sample/
├── src/
│   ├── index.js          # 진입점 - 전체 흐름 실행 예제
│   ├── supabaseClient.js # Supabase 클라이언트 초기화
│   ├── users.js          # users 테이블 CRUD
│   ├── posts.js          # post 테이블 CRUD + 조회수
│   ├── comments.js       # comment 테이블 CRUD (대댓글 지원)
│   ├── tags.js           # tag / post_tag 테이블 CRUD
│   └── likes.js          # post_like / comment_like 테이블 CRUD
├── package.json
└── README.md
```

## 데이터베이스 테이블 구조

| 테이블 | 설명 |
|---|---|
| `users` | 사용자 (login_id, password, nickname, status) |
| `post` | 게시글 (author_id, title, content, view_count) |
| `comment` | 댓글 / 대댓글 (post_id, author_id, content, parent_comment_id) |
| `tag` | 태그 (name) |
| `post_tag` | 게시글-태그 N:M 관계 |
| `post_like` | 게시글 좋아요 |
| `comment_like` | 댓글 좋아요 |

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. Supabase API 키 설정 (필수)

`src/supabaseClient.js` 파일을 열어 아래 두 값을 실제 Supabase 프로젝트의 값으로 교체하세요.

```js
const supabaseUrl = 'https://<your-project-id>.supabase.co'   // Project URL
const supabaseKey = '<your-anon-key>'                          // API Key (anon/public)
```

> **키를 확인하는 방법**
> Supabase 대시보드 → 해당 프로젝트 선택 → **Project Settings > API** 메뉴에서 확인할 수 있습니다.
>
> - **Project URL**: `https://xxxx.supabase.co` 형태
> - **anon / public key**: `eyJ...` 로 시작하는 JWT 토큰
>
> ⚠️ `service_role` 키는 **절대 클라이언트 코드에 포함하지 마세요.** 학습 목적이므로 `anon` 키를 사용합니다.

### 3. 실행

```bash
npm start
```

`index.js`에 정의된 시나리오가 순서대로 실행됩니다:
1. 전체 users / posts 조회
2. 새 user 생성
3. 새 post 생성
4. comment 작성
5. tag 생성 및 post에 연결
6. post 좋아요
7. post 상세 조회, 댓글 목록, 전체 태그 조회

## 주요 API 패턴

### 데이터 조회 (SELECT)
```js
const { data, error } = await supabase
  .from('post')
  .select('*, users!post_author_id_fkey(id, nickname)')
  .order('created_at', { ascending: false })
```

### 데이터 삽입 (INSERT)
```js
const { data, error } = await supabase
  .from('post')
  .insert([{ author_id, title, content }])
  .select()
  .single()
```

### 데이터 수정 (UPDATE)
```js
const { data, error } = await supabase
  .from('post')
  .update({ title: '수정된 제목' })
  .eq('id', postId)
  .select()
  .single()
```

### 데이터 삭제 (DELETE)
```js
const { error } = await supabase
  .from('post')
  .delete()
  .eq('id', postId)
```

## 요구 사항

- Node.js 18 이상
- Supabase 프로젝트 및 API 키
