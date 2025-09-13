import {
  ActorsMovieModel,
  DetailMovieModel,
  MovieModel,
} from '../../core/models/movie.model';
import {
  ActorsMovieResponse,
  Cast,
  DetailMovieResponse,
  Result,
} from '../interfaces/movie-db.response';

export class MovieMaper {
  static fromMoviesResultToEntity(result: Result): MovieModel {
    return {
      id: result.id,
      title: result.title,
      backdrop: `https://image.tmdb.org/t/p/w500${result.backdrop_path}`,
      description: result.overview,
      poster: `https://image.tmdb.org/t/p/w500${result.poster_path}`,
      rating: result.popularity,
      releaseDate: result.release_date,
    };
  }

  static fromDetailToEntity(response: DetailMovieResponse): DetailMovieModel {
    return {
      genres: response.genres.map(genres => genres.name),
      budget: response.revenue,
      originalTitle: response.original_title,
      id: response.id,
      title: response.title,
      backdrop: `https://image.tmdb.org/t/p/w500${response.backdrop_path}`,
      description: response.overview,
      poster: `https://image.tmdb.org/t/p/w500${response.poster_path}`,
      rating: response.popularity,
      releaseDate: response.release_date,
      productionCompanies: response.production_companies,
      duration: response.runtime,
    };
  }

  static fromActorsToEntity(response: Cast): ActorsMovieModel {
    return {
      avatar: `https://image.tmdb.org/t/p/w500${response.profile_path}`,
      character: response.character ?? '',
      id: response.id,
      name: response.name
    };
  }
}
