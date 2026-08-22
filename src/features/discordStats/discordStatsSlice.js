import { createSlice } from '@reduxjs/toolkit'
import { fetchDiscordStatsThunk } from './discordStatsThunks.js'

const initialState = {
  name: null,
  presenceCount: 0,
  members: [],
  instantInvite: null,
  status: 'idle',
  error: null,
}

const discordStatsSlice = createSlice({
  name: 'discordStats',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiscordStatsThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchDiscordStatsThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.name = action.payload.name
        state.presenceCount = action.payload.presence_count
        state.members = action.payload.members
        state.instantInvite = action.payload.instant_invite
      })
      .addCase(fetchDiscordStatsThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export default discordStatsSlice.reducer