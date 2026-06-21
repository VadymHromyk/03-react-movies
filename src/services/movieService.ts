import axios from "axios";
import type { Movie } from "../types/movie";
const myKey = import.meta.env.VITE_TMDB_TOKEN;

interface MovieResponse {
  results: Movie[];
}

const url =
  "https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US&page=1";

export async function fetchMovies(query: string): Promise<Movie[]> {
  const options = {
    method: "GET",
    params: {
      query,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };

  const { data } = await axios.get<MovieResponse>(url, options);

  return data.results;
}
