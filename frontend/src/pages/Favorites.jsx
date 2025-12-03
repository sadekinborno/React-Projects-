import "../css/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites() {
    const {Favorites} = useMovieContext()

    if(Favorites) {
        return <div className="favorites-page">
            <h2>Your Favorite Movies</h2>
            {Favorites.length === 0 ? <p>You have no favorite movies yet.</p> : 
            <div className="movies-grid">
                {Favorites.map(movie => <MovieCard key={movie.id} movie={movie} />)}
            </div>
            }
        </div>
    }
}

export default Favorites