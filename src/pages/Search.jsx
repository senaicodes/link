import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import { isSupabaseConfigured, supabase } from '../supabaseClient.js'

function Search() {
  const [profiles, setProfiles] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfiles = async () => {
      if (!isSupabaseConfigured) {
        setLoading(false)
        return
      }

      const { data } = await supabase
        .from('profiles')
        .select('id, full_name, country, whatsapp_number, bio')
        .order('country')

      setProfiles(data ?? [])
      setLoading(false)
    }

    loadProfiles()
  }, [])

  const matches = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase()
    if (!cleanQuery) return []

    return profiles.filter((profile) => {
      return [profile.full_name, profile.country, profile.whatsapp_number, profile.bio]
        .join(' ')
        .toLowerCase()
        .includes(cleanQuery)
    })
  }, [profiles, query])

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Global search</p>
        <h1>Search everyone, then jump into their country.</h1>
      </div>

      <SearchBar value={query} onChange={setQuery} />

      {loading && <p className="muted">Loading profiles...</p>}

      <div className="profile-list">
        {matches.map((profile) => (
          <Link
            className="search-result"
            key={profile.id}
            to={`/country/${encodeURIComponent(profile.country)}`}
          >
            <strong>{profile.full_name}</strong>
            <span>{profile.country}</span>
            <small>{profile.whatsapp_number}</small>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Search
