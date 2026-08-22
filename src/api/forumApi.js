import axiosClient from './axiosClient.js'

export async function fetchThreads({ categoryId, search, page = 1, limit = 6 } = {}) {
  const params = { _page: page, _per_page: limit, _sort: '-createdAt' }
  if (categoryId) params.categoryId = categoryId
  if (search) params['title:contains'] = search

  const response = await axiosClient.get('/threads', { params })
  const { data, items: totalCount } = response.data
  return { items: data, totalCount }
}

export async function fetchThreadById(id) {
  const response = await axiosClient.get(`/threads/${id}`)
  return response.data
}

export async function createThread(thread) {
  const response = await axiosClient.post('/threads', {
    ...thread,
    createdAt: new Date().toISOString(),
  })
  return response.data
}

export async function updateThread(id, thread) {
  const response = await axiosClient.put(`/threads/${id}`, thread)
  return response.data
}

export async function deleteThread(id) {
  await axiosClient.delete(`/threads/${id}`)
  return id
}

export async function fetchCommentsByThreadId(threadId) {
  const response = await axiosClient.get('/comments', {
    params: { threadId, _sort: 'createdAt' },
  })
  return response.data
}

export async function createComment(comment) {
  const response = await axiosClient.post('/comments', {
    ...comment,
    createdAt: new Date().toISOString(),
  })
  return response.data
}

export async function deleteComment(id) {
  await axiosClient.delete(`/comments/${id}`)
  return id
}