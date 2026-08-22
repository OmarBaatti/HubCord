import axiosClient from './axiosClient.js'

export async function fetchLibraryItems({ categoryId, search, page = 1, limit = 6 } = {}) {
  const params = { _page: page, _per_page: limit, _sort: '-createdAt' }
  if (categoryId) params.categoryId = categoryId
  if (search) params['title:contains'] = search

  const response = await axiosClient.get('/libraryItems', { params })
  const { data, items: totalCount } = response.data
  return { items: data, totalCount }
}

export async function fetchLibraryItemById(id) {
  const response = await axiosClient.get(`/libraryItems/${id}`)
  return response.data
}

export async function createLibraryItem(item) {
  const response = await axiosClient.post('/libraryItems', {
    ...item,
    createdAt: new Date().toISOString(),
  })
  return response.data
}

export async function updateLibraryItem(id, item) {
  const response = await axiosClient.put(`/libraryItems/${id}`, item)
  return response.data
}

export async function deleteLibraryItem(id) {
  await axiosClient.delete(`/libraryItems/${id}`)
  return id
}

export async function fetchCategories() {
  const response = await axiosClient.get('/categories')
  return response.data
}