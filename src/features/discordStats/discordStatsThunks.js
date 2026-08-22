import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchDiscordWidget } from '../../api/discordApi.js'

export const fetchDiscordStatsThunk = createAsyncThunk(
  'discordStats/fetch',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchDiscordWidget()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)