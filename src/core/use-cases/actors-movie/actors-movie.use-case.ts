import React from 'react';
import { HttpAdapter } from '../../../config/adapters/http/http.adpater';
import { ActorsMovieModel, DetailMovieModel } from '../../models/movie.model';
import { MovieMaper } from '../../../infraestructure/mapper/movie.mapper';
import {
  ActorsMovieResponse,
  DetailMovieResponse,
} from '../../../infraestructure/interfaces/movie-db.response';

export const ActorsMovieUseCase = async (
  fetcher: HttpAdapter,
  movieId: number,
): Promise<ActorsMovieModel[]> => {
  try {
    const response = await fetcher.get<ActorsMovieResponse>(
      `/${movieId}/credits`,
    );
    return response.cast && response.cast.length > 0
      ? response.cast.map(cast => MovieMaper.fromActorsToEntity(cast))
      : response.crew.map(crew => MovieMaper.fromActorsToEntity(crew));
  } catch (error) {
    console.log(error);
    throw new Error('Error fetch movie - films');
  }
};
