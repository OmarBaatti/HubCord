import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAllUsers } from '../../api/usersApi.js'

export const fetchAllUsersThunk = createAsyncThunk(
  'users/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchAllUsers()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)