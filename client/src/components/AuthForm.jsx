import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const inputClass =
  'w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 px-3.5 py-2.5 rounded-lg text-sm text-gray-900 dark:text-white focus:border-indigo-500 outline-none transition-colors'
const labelClass = 'block text-gray-700 dark:text-gray-300 font-medium text-xs mb-1'

/**
 * Reusable email + password auth form.
 *
 * mode="signin" -> email + password
 * mode="signup" -> firstName + lastName + email + password
 *
 * On success the session is persisted by the auth context and the user is
 * navigated to the admin dashboard.
 */
const AuthForm = ({ mode = 'signin' }) => {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = isSignup
      ? await register({ email, password, firstName, lastName })
      : await login(email, password)

    if (result.ok) {
      navigate('/admin')
    } else {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isSignup && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="firstName">
              ስም
            </label>
            <input
              id="firstName"
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={inputClass}
              placeholder="ስም"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="lastName">
              የአባት ስም
            </label>
            <input
              id="lastName"
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={inputClass}
              placeholder="የአባት ስም"
            />
          </div>
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="email">
          ኢሜል
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="password">
          የመግቢያ ቃል
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
          placeholder="••••••••"
        />
      </div>

      {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'በመጠባበቅ ላይ...' : isSignup ? 'ይመዝገቡ' : 'ይግቡ'}
      </button>
    </form>
  )
}

export default AuthForm
