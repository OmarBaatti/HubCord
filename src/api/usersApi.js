import axiosClient from './axiosClient.js'

export async function fetchStaffUsers() {
  const response = await axiosClient.get('/users', {
    params: { role: 'staff' },
  })
  // Never expose passwords, even from a mock backend
  return response.data.map(({ password, ...safeUser }) => safeUser)
}