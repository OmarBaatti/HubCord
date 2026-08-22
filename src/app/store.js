import { configureStore } from '@reduxjs/toolkit'

// Placeholder reducer so the store is valid until real slices
// (auth, library, forum, discordStats) are added in later steps.
const placeholderReducer = (state = {}, action) => state

export const store = configureStore({
  reducer: {
    placeholder: placeholderReducer,
  },
})