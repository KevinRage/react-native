export interface MovieModel {
  id: number;
  title: string;
  description: string;
  releaseDate: Date;
  rating: number;
  poster: string;
  backdrop: string;
}

export interface DetailMovieModel extends MovieModel {
  genres: string[];
  duration: number;
  budget: number;
  originalTitle: string;
  productionCompanies: string[];
}

export interface ActorsMovieModel {
  id: number;
  name: string;
  character: string;
  avatar: string;
}
