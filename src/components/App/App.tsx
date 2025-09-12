import { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import { fetchMovies } from "../../services/movieService";
import toast from "react-hot-toast";
import type {Movie} from "../../types/movie";
import css from "./App.module.css";
function App() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const handleSearch = async (query: string) => {
        setLoading(true);
        setError(false);
        setMovies([]);

        try {
            const result = await fetchMovies({ query });
            if(result.length === 0){
                toast.error("No movies found for your request.");
            }    
                setMovies(result);
            }catch {
                setError(true);
            }finally {
                setLoading(false);
            }
        };

    return (
        <div className={css.container}>
            <SearchBar onSubmit={handleSearch} /> 
            {loading && <Loader />}
            {error && <ErrorMessage />}
            {!loading && !error && movies.length > 0 && (
                <MovieGrid movies={movies} onSelect={setSelectedMovie} />
            )}
            {selectedMovie && (
                <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
     

                     
        </div>

    )

}
export default App;