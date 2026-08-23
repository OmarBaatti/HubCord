import axiosClient from './axiosClient.js'

export async function fetchAllUsers() {
  const response = await axiosClient.get('/users')
  return response.data.map(({ password, ...safeUser }) => safeUser)
}

export async function fetchStaffUsers() {
  const response = await axiosClient.get('/users', { params: { role: 'staff' } })
  return response.data.map(({ password, ...safeUser }) => safeUser)
}