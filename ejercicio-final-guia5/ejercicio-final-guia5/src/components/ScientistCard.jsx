import { getImageUrl } from '../utils'

export default function ScientistCard({ person }) {
  const { name, imageId, profession, awards, discoveries } = person

  return (
    <article className="card">
      <h2 className="card-title">{name}</h2>

      <div className="row">
        <img
          className="avatar"
          src={getImageUrl({ imageId }, 's')}
          alt={name}
          width={96}
          height={96}
        />

        <ul className="details">
          <li><strong>Profesión:</strong> {profession}</li>
          <li><strong>Premios:</strong> {awards.count} ({awards.list.join(', ')})</li>
          <li><strong>Descubrió:</strong> {discoveries}</li>
        </ul>
      </div>
    </article>
  )
}
