import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks.js'
import { loginThunk } from '../features/auth/authThunks.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function LoginPage() {
  useDocumentTitle('Log in')

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState('')

  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { status, error } = useAppSelector((state) => state.auth)

  function handleSubmit(e) {
    e.preventDefault()
    setFormError('')

    if (!username.trim() || !password.trim()) {
      setFormError('Username and password are required.')
      return
    }

    dispatch(loginThunk({ username, password })).then((result) => {
      if (loginThunk.fulfilled.match(result)) {
        navigate('/')
      }
    })
  }

  return (
    <div className="hero min-h-[70vh]">
      <div className="hero-content w-full max-w-sm">
        <div className="card bg-base-100 shadow-sm w-full">
          <div className="card-body">
            <h1 className="text-2xl font-bold text-center mb-2">Log in to HubCord</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label htmlFor="username" className="label">
                  <span className="label-text">Username</span>
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>

              <div className="form-control">
                <label htmlFor="password" className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>

              {formError && <div className="alert alert-error text-sm py-2">{formError}</div>}
              {error && <div className="alert alert-error text-sm py-2">{error}</div>}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn btn-primary w-full"
              >
                {status === 'loading' ? 'Logging in...' : 'Log in'}
              </button>
            </form>

            <div className="divider text-xs">demo accounts</div>
            <p className="text-xs text-base-content/60 text-center">
              staffmember / staff123 — staff role<br />
              regularuser / member123 — member role
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage