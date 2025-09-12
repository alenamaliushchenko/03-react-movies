import axios from "axios";
import type { Movie, MoviesResponse } from "../types/movie";

const API_URL = "https://api.themoviedb.org/3/search/movie";

export interface FetchUserParams {
    query: string;
    page?: number;
}

export const fetchMovies = async (params: FetchUserParams): Promise<Movie[]> => {
    const token = import.meta.env.VITE_TMDB_TOKEN;
    try {
        const response = await axios.get<MoviesResponse>(API_URL, {
            params: {query: params.query, page: params.page || 1},
            headers:  { Authorization: `Bearer ${token}` },

        });
        return response.data.results;
    } catch (error) {
        console.error("Error fetching movies:", error);
        throw new Error("Failed to fetch movies");
    }
};    