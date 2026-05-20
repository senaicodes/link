function UserCard({ profile }) {
  const whatsappLink = `https://wa.me/${profile.whatsapp_number.replace(/\D/g, '')}`

  return (
    <article className="user-card">
      <div>
        <h3>{profile.full_name}</h3>
        <p>{profile.bio}</p>
      </div>
      <div className="user-card-footer">
        <span>{profile.whatsapp_number}</span>
        <a href={whatsappLink} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </div>
    </article>
  )
}

export default UserCard
