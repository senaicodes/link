import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../supabaseClient.js'

const initialProfile = {
  full_name: '',
  country: '',
  whatsapp_number: '',
  bio: '',
}

function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(initialProfile)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const loadUserProfile = async () => {
      if (!isSupabaseConfigured) {
        setLoading(false)
        return
      }

      const { data: userData } = await supabase.auth.getUser()

      if (!userData.user) {
        navigate('/login')
        return
      }

      setUser(userData.user)

      const { data } = await supabase
        .from('profiles')
        .select('full_name, country, whatsapp_number, bio')
        .eq('id', userData.user.id)
        .maybeSingle()

      if (data) setProfile(data)
      setLoading(false)
    }

    loadUserProfile()
  }, [navigate])

  const updateField = (field, value) => {
    setProfile((currentProfile) => ({ ...currentProfile, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!supabase) return
    setSaving(true)
    setMessage('')

    const payload = {
      id: user.id,
      full_name: profile.full_name.trim(),
      country: profile.country.trim(),
      whatsapp_number: profile.whatsapp_number.trim(),
      bio: profile.bio.trim(),
      updated_at: new Date().toISOString(),
    }

    const { error } = await supabase.from('profiles').upsert(payload)

    if (error) setMessage(error.message)
    else setMessage('Profile saved.')

    setSaving(false)
  }

  if (!isSupabaseConfigured) {
    return (
      <section className="dashboard">
        <div className="notice">
          Add your Supabase environment variables before using the dashboard.
        </div>
      </section>
    )
  }

  if (loading) return <p className="muted">Loading dashboard...</p>

  return (
    <section className="dashboard">
      <div className="section-heading">
        <p className="eyebrow">Your profile</p>
        <h1>Add your country, WhatsApp number, name, and bio.</h1>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            value={profile.full_name}
            onChange={(event) => updateField('full_name', event.target.value)}
            placeholder="Your name"
            required
          />
        </label>
        <label>
          Country
          <input
            value={profile.country}
            onChange={(event) => updateField('country', event.target.value)}
            placeholder="United States"
            required
          />
        </label>
        <label>
          WhatsApp number
          <input
            value={profile.whatsapp_number}
            onChange={(event) => updateField('whatsapp_number', event.target.value)}
            placeholder="+15551234567"
            required
          />
        </label>
        <label>
          Bio
          <textarea
            value={profile.bio}
            onChange={(event) => updateField('bio', event.target.value)}
            placeholder="Tell people who you are and what you are looking for"
            rows="5"
            required
          />
        </label>
        <button disabled={saving} type="submit">
          {saving ? 'Saving...' : 'Save profile'}
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}
    </section>
  )
}

export default Dashboard
