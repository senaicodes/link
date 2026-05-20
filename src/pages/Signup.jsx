import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient.js'

function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setMessage('Add your Supabase environment variables before signing up.')
      return
    }

    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.signUp({ email, password })

    if (error) setMessage(error.message)
    else {
      setMessage('Account created. Check your email if Supabase asks for confirmation.')
      navigate('/dashboard')
    }

    setLoading(false)
  }

  return (
    <section className="auth-panel">
      <h1>Create your Link account</h1>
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
            minLength="6"
            required
          />
        </label>
        <button disabled={loading || !supabase} type="submit">
          {loading ? 'Creating...' : 'Sign up'}
        </button>
      </form>
      {message && <p className="form-message">{message}</p>}
      <p className="muted">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  )
}

export default Signup
