import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice.js'
import libraryReducer from '../features/library/librarySlice.js'
import forumReducer from '../features/forum/forumSlice.js'
import discordStatsReducer from '../features/discordStats/discordStatsSlice.js'
import teamReducer from '../features/team/teamSlice.js'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    library: libraryReducer,
    forum: forumReducer,
    discordStats: discordStatsReducer,
    team: teamReducer,
  },
})