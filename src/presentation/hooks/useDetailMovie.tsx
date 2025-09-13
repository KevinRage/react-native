import React, { useEffect, useState } from 'react';
import * as UseCases from '../../core/use-cases';
import { movieDBFetcher } from '../../config/adapters/movieDB.adapter';
import {
  ActorsMovieModel,
  DetailMovieModel,
} from '../../core/models/movie.model';

export const useDetailMovie = (movieId: number) => {
  const [isLoading, setIsLoading] = useState(true);
  const [detail, setDetail] = useState<DetailMovieModel>();
  const [actors, setActors] = useState<ActorsMovieModel[]>();

  useEffect(() => {
    loadMovie();
  }, [movieId]);

  const loadMovie = async () => {
    setIsLoading(true);
    const [detailMovie, actorsList] = await Promise.all([
      UseCases.DetailMovieUseCase(movieDBFetcher, movieId),
      UseCases.ActorsMovieUseCase(movieDBFetcher, movieId),
    ]);
    setDetail(detailMovie);
    setActors(actorsList);
    setIsLoading(false);
  };

  return {
    detail,
    isLoading,
    actors,
  };
};
