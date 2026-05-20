import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient.js'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setMessage('Add your Supabase environment variables before logging in.')
      return
    }

    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) setMessage(error.message)
    else navigate('/dashboard')

    setLoading(false)
  }

  return (
    <section className="auth-panel">
      <h1>Login to Link</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            required
          />
        </label>
        <button disabled={loading || !supabase} type="submit">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      {message && <p className="form-message">{message}</p>}
      <p className="muted">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </section>
  )
}

export default Login
