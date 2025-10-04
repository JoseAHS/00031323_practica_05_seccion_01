import './App.css'
import ScientistCard from './components/ScientistCard'

const scientists = [
  {
    name: 'Maria Skłodowska-Curie',
    imageId: 'szV5sdG',  // ID de imagen en imgur
    profession: 'física y química',
    awards: {
      count: 4,
      list: [
        'Premio Nobel de Física',
        'Premio Nobel de Química',
        'Medalla Davy',
        'Medalla Matteucci'
      ]
    },
    discoveries: 'polonio (elemento químico)'
  },
  {
    name: 'Katsuko Saruhashi',
    imageId: 'YfeOqp2',
    profession: 'geoquímica',
    awards: {
      count: 2,
      list: [
        'Premio Miyake de geoquímica',
        'Premio Tanaka'
      ]
    },
    discoveries: 'un método para medir el dióxido de carbono en el agua de mar'
  }
]

export default function App() {
  return (
    <div className="container">
      <h1>Científicos Notables</h1>
      <div className="stack">
        {scientists.map((s) => (
          <ScientistCard key={s.name} person={s} />
        ))}
      </div>
    </div>
  )
}

