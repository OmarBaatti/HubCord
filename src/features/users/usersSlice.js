import { createSlice } from '@reduxjs/toolkit'
import { fetchAllUsersThunk } from './usersThunks.js'

const initialState = {
  byId: {},
  status: 'idle',
  error: null,
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsersThunk.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchAllUsersThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.byId = Object.fromEntries(action.payload.map((user) => [user.id, user]))
      })
      .addCase(fetchAllUsersThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export default usersSlice.reducer

// Selector — returns a safe fallback if the user was deleted or hasn't loaded yet
export function selectUserById(state, id) {
  return (
    state.users.byId[id] || {
      displayName: 'Unknown user',
      avatarUrl: 'https://i.pravatar.cc/150?img=0',
    }
  )
}