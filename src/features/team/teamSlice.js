import { createSlice } from '@reduxjs/toolkit'
import { fetchStaffUsersThunk } from './teamThunks.js'

const initialState = {
  staffUsers: [],
  status: 'idle',
  error: null,
}

const teamSlice = createSlice({
  name: 'team',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchStaffUsersThunk.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchStaffUsersThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.staffUsers = action.payload
      })
      .addCase(fetchStaffUsersThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export default teamSlice.reducer