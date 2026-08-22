import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchStaffUsers } from '../../api/usersApi.js'

export const fetchStaffUsersThunk = createAsyncThunk(
  'team/fetchStaffUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchStaffUsers()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)