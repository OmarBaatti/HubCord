import { createSlice } from '@reduxjs/toolkit'
import { loginThunk } from './authThunks.js'

const storedUser = JSON.parse(localStorage.getItem('hubcord_user'))

const initialState = {
  user: storedUser || null,
  role: storedUser?.role || null,
  isAuthenticated: !!storedUser,
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.role = null
      state.isAuthenticated = false
      state.status = 'idle'
      state.error = null
      localStorage.removeItem('hubcord_user')
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
        state.role = action.payload.role
        state.isAuthenticated = true
        localStorage.setItem('hubcord_user', JSON.stringify(action.payload))
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer