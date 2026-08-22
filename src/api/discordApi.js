import axios from 'axios'

// Separate axios instance: different base URL, no auth headers, and this
// one talks directly to Discord rather than our json-server backend.
const discordClient = axios.create({
  baseURL: 'https://discord.com/api',
})

const GUILD_ID = import.meta.env.VITE_DISCORD_GUILD_ID

export async function fetchDiscordWidget() {
  const response = await discordClient.get(`/guilds/${GUILD_ID}/widget.json`)
  return response.data
}