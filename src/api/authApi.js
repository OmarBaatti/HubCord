import axiosClient from './axiosClient.js'

export async function loginRequest({ username, password }) {
  const response = await axiosClient.get('/users', {
    params: { username },
  })

  const user = response.data[0]

  if (!user || user.password !== password) {
    throw new Error('Invalid username or password')
  }

  // Never keep the password around in app state
  const { password: _password, ...safeUser } = user
  return safeUser
}