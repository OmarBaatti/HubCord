import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchDiscordStatsThunk } from './discordStatsThunks.js'

const POLL_INTERVAL_MS = 30000

function DiscordWidget() {
  const dispatch = useAppDispatch()
  const { name, presenceCount, members, instantInvite, status, error } = useAppSelector(
    (state) => state.discordStats,
  )

  useEffect(() => {
    dispatch(fetchDiscordStatsThunk())
    const intervalId = setInterval(() => dispatch(fetchDiscordStatsThunk()), POLL_INTERVAL_MS)
    return () => clearInterval(intervalId)
  }, [dispatch])

  if (status === 'loading' && !name) return <span className="loading loading-spinner" />
  if (status === 'failed')
    return <div className="alert alert-warning">Couldn't load Discord stats: {error}</div>
  if (!name) return null

  return (
    <div className="card bg-base-100 shadow-sm">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h3 className="card-title">{name}</h3>
          <span className="badge badge-success gap-1">
            <span className="w-2 h-2 rounded-full bg-success-content" />
            {presenceCount} online
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {members.slice(0, 8).map((member) => (
            <span key={member.id} className="badge badge-outline">
              {member.username}
            </span>
          ))}
        </div>
        {instantInvite && (
          <div className="card-actions mt-4">
            <a href={instantInvite} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
              Join the server
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiscordWidget