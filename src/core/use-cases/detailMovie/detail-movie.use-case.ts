import React from 'react';
import { HttpAdapter } from '../../../config/adapters/http/http.adpater';
import { DetailMovieModel } from '../../models/movie.model';
import { MovieMaper } from '../../../infraestructure/mapper/movie.mapper';
import { DetailMovieResponse } from '../../../infraestructure/interfaces/movie-db.response';

export const DetailMovieUseCase = async (
  fetcher: HttpAdapter,
  movieId: number,
): Promise<DetailMovieModel> => {
  try {
    const response = await fetcher.get<DetailMovieResponse>(`/${movieId}`);
    return MovieMaper.fromDetailToEntity(response);
  } catch (error) {
    console.log(error);
    throw new Error('Error fetch movie - films');
  }
};
