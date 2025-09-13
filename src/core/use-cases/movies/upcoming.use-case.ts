import { HttpAdapter } from "../../../config/adapters/http/http.adpater";
import type { MoviesResponse } from "../../../infraestructure/interfaces/movie-db.response";
import { MovieMaper } from "../../../infraestructure/mapper/movie.mapper";
import { MovieModel } from "../../models/movie.model";

export const upcomingUseCase = async (fetcher: HttpAdapter): Promise<MovieModel[]> =>{

  try {
    const response = await fetcher.get<MoviesResponse>('/upcoming');

    return response.results.map( movie => MovieMaper.fromMoviesResultToEntity(movie));
    
  } catch (error) {
    console.log(error);
    throw new Error('Error fetch movie - films')
    
  }
}