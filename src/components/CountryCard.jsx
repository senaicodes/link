import { Link } from 'react-router-dom'

function CountryCard({ country }) {
  return (
    <Link className="country-button" to={`/country/${encodeURIComponent(country)}`}>
      <span>{country}</span>
    </Link>
  )
}

export default CountryCard
