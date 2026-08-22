import { createAsyncThunk } from '@reduxjs/toolkit'
import { loginRequest } from '../../api/authApi.js'

export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const user = await loginRequest({ username, password })
      return user
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)