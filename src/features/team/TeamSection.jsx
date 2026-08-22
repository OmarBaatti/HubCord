import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchStaffUsersThunk } from './teamThunks.js'

function TeamSection() {
  const dispatch = useAppDispatch()
  const { staffUsers, status } = useAppSelector((state) => state.team)

  useEffect(() => {
    dispatch(fetchStaffUsersThunk())
  }, [dispatch])

  if (status === 'loading') return <span className="loading loading-spinner" />
  if (status === 'succeeded' && staffUsers.length === 0) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {staffUsers.map((member) => (
        <div key={member.id} className="card bg-base-100 shadow-sm">
          <div className="card-body items-center text-center">
            <div className="avatar">
              <div className="w-16 rounded-full">
                <img src={member.avatarUrl} alt={member.displayName} />
              </div>
            </div>
            <h3 className="font-semibold">{member.displayName}</h3>
            <p className="text-sm text-base-content/60">{member.title || 'Staff'}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TeamSection