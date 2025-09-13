import { TOKEN } from "@env";
import { AxiosAdapter } from "./http/axios.adapter";

export const movieDBFetcher = new AxiosAdapter({
  baseUrl: 'https://api.themoviedb.org/3/movie',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${TOKEN}`
  }
})