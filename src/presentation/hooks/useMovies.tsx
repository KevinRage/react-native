import { useEffect, useState } from 'react';
import { MovieModel } from '../../core/models/movie.model';
import * as UseCases from '../../core/use-cases';
import { movieDBFetcher } from '../../config/adapters/movieDB.adapter';

let popPage = 1;

export const useMovies = () => {
  const [isLoading, setLoading] = useState<boolean>(true);
  const [nowPlaying, setNoyPlaying] = useState<MovieModel[]>([]);
  const [upcoming, setUpcoming] = useState<MovieModel[]>([]);
  const [topRated, setTopRated] = useState<MovieModel[]>([]);
  const [popular, setPopular] = useState<MovieModel[]>([]);
  const [popularPage, setPopularPage]= useState(1);

  useEffect(() => {
    initLoad();
  }, []);

  const initLoad = async () => {
    const [nowPlaying, upcoming, popular, topRated] = await Promise.all([
      UseCases.nowPlayingUseCase(movieDBFetcher),
      UseCases.upcomingUseCase(movieDBFetcher),
      UseCases.popularUseCase(movieDBFetcher),
      UseCases.topRatedUseCase(movieDBFetcher),
    ]);
    setNoyPlaying(nowPlaying);
    setUpcoming(upcoming);
    setTopRated(topRated);
    setPopular(popular);
    setLoading(false);
  };
  return {
    isLoading,
    nowPlaying,
    upcoming,
    popular,
    topRated,
    popularPage,

    popularNextPage: async () => {
      setPopularPage(popPage++)
      const popularMovies = await UseCases.popularUseCase(movieDBFetcher, {
        page: popularPage,
      });
      setPopular(popularMovies);
    },
    previewNextPage: async () => {
      setPopularPage(popPage--)
      const popularMovies = await UseCases.popularUseCase(movieDBFetcher, {
        page: popularPage,
      });
      setPopular(popularMovies);
    },
  };
};
