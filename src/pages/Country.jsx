import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import UserCard from '../components/UserCard.jsx'
import { isSupabaseConfigured, supabase } from '../supabaseClient.js'

function Country() {
  const { countryName } = useParams()
  const country = decodeURIComponent(countryName)
  const [profiles, setProfiles] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProfiles = async () => {
      if (!isSupabaseConfigured) {
        setLoading(false)
        return
      }

      const { data, error: profileError } = await supabase
        .from('profiles')
        .select('id, full_name, country, whatsapp_number, bio')
        .eq('country', country)
        .order('full_name')

      if (profileError) setError(profileError.message)
      else setProfiles(data ?? [])
      setLoading(false)
    }

    loadProfiles()
  }, [country])

  const rankedProfiles = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase()

    if (!cleanQuery) return profiles

    return profiles
      .map((profile) => {
        const name = profile.full_name.toLowerCase()
        const phone = profile.whatsapp_number.toLowerCase()
        const bio = profile.bio.toLowerCase()
        const startsWithQuery = [name, phone, bio].some((field) =>
          field.startsWith(cleanQuery),
        )
        const includesQuery = [name, phone, bio].some((field) => field.includes(cleanQuery))
        const score = startsWithQuery ? 2 : includesQuery ? 1 : 0

        return { profile, score }
      })
      .sort((first, second) => {
        if (second.score !== first.score) return second.score - first.score

        return first.profile.full_name.localeCompare(second.profile.full_name)
      })
      .map((result) => result.profile)
  }, [profiles, query])

  return (
    <section className="page-section">
      <Link className="back-link" to="/">
        Back to countries
      </Link>
      <div className="section-heading">
        <p className="eyebrow">Contacts in</p>
        <h1>{country}</h1>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder={`Search ${country} by name, WhatsApp number, or bio`}
      />

      {error && <div className="error">{error}</div>}
      {loading && <p className="muted">Loading people...</p>}

      {!loading && profiles.length === 0 && (
        <p className="muted">No contacts have been added for this country yet.</p>
      )}

      <div className="profile-grid">
        {rankedProfiles.map((profile) => (
          <UserCard key={profile.id} profile={profile} />
        ))}
      </div>
    </section>
  )
}

export default Country
