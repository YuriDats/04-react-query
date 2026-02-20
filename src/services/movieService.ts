import axios from "axios";
import type {Movie} from "../types/movie";

const token = import.meta.env.VITE_TMDB_TOKEN;

interface TmdbSearchResponse {
    results: Movie[];
    total_pages: number;
    page: number;
}

export default async function fetchMovies(query: string, page: number): Promise<TmdbSearchResponse> {
    const url = "https://api.themoviedb.org/3/search/movie";

    const options = {
    method: 'GET',
    headers: {
    accept: 'application/json',
    Authorization: `Bearer ${token}`
    },
      params: {
        query,
        page
    },
    };
    const response = await axios.get<TmdbSearchResponse>(url, options);
    console.log(response.data);
    return response.data;

};
