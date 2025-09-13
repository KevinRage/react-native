import { StackScreenProps } from '@react-navigation/stack';
import React, { useEffect } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { RootStackParams } from '../../navigation/Navigator';
import { useDetailMovie } from '../../hooks/useDetailMovie';
import { MovieHeader } from '../../components/movie/MovieHeader';
import { MovieDetails } from '../../components/movie/MovieDetails';
import { Loader } from '../../components/loader/Loader';

interface Props extends StackScreenProps<RootStackParams, 'Details'> {}

export const DetailsScreen = ({ route }: Props) => {
  const { movieId } = route.params;
  const { detail, isLoading, actors } = useDetailMovie(movieId);

  if (isLoading) {
    return <Loader></Loader>;
  }

  return (
    <ScrollView>
      <MovieHeader movie={detail!}></MovieHeader>
      <MovieDetails movie={detail!} actors={actors!}></MovieDetails>
    </ScrollView>
  );
};
