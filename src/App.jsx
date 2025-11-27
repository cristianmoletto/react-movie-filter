import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import { useEffect } from 'react'

const films = [
  { title: 'Inception', genre: 'Fantascienza' },
  { title: 'Il Padrino', genre: 'Thriller' },
  { title: 'Titanic', genre: 'Romantico' },
  { title: 'Batman', genre: 'Azione' },
  { title: 'Interstellar', genre: 'Fantascienza' },
  { title: 'Pulp Fiction', genre: 'Thriller' },
]

const genres = [
  'Fantascienza', 'Thriller', 'Romantico', 'Azione'
]

// const [activeFilm, setActiveFilm] = useState("")



function filterFilm() {
  setActiveFilm( genres.filter((genre) => genre === activeFilm))
}

function App() {

  return (
    <>
      <div className="container">
        <select name="select" id="">
          {genres.map((genre, index) => <option key={index}>{genre}</option>)}
        </select>
        <div className="container">
          {
            films.map((film, index) =>
              <div className='card my-3' key={index}>
                <div className="card-header">
                  {film.title}
                </div>
                <div className="card-body">
                  {film.genre}
                </div>
              </div>
            )
          }
        </div>
      </div>
    </>
  )
}

export default App
