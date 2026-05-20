import { useEffect, useMemo, useState } from 'react'
import CountryCard from '../components/CountryCard.jsx'
import { isSupabaseConfigured, supabase } from '../supabaseClient.js'

function Home() {
  const [profiles, setProfiles] = useState([])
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
        .select('country')
        .order('country')

      if (profileError) setError(profileError.message)
      else setProfiles(data ?? [])
      setLoading(false)
    }

    loadProfiles()
  }, [])

  const countries = useMemo(() => {
    const countryMap = new Map()

    profiles.forEach((profile) => {
      const country = profile.country.trim()

      if (country) countryMap.set(country.toLowerCase(), country)
    })

    return [...countryMap.values()].sort((first, second) => first.localeCompare(second))
  }, [profiles])

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">People directory</p>
        <h1>Choose a country to find people.</h1>
      </div>

      {!isSupabaseConfigured && (
        <div className="notice">
          Add your Supabase URL and anon key in a `.env` file to load live countries.
        </div>
      )}

      {error && <div className="error">{error}</div>}
      {loading && <p className="muted">Loading countries...</p>}

      {!loading && countries.length === 0 && isSupabaseConfigured && (
        <p className="muted">No profiles yet. Create one from the dashboard.</p>
      )}

      <div className="country-grid">
        {countries.map((country) => (
          <CountryCard key={country} country={country} />
        ))}
      </div>
    </section>
  )
}

export default Home
