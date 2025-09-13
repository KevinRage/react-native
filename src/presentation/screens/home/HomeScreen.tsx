import React from 'react';
import { Text, View } from 'react-native';
import { useMovies } from '../../hooks/useMovies';
import {
  GestureHandlerRootView,
  ScrollView,
} from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PosterCarousel } from '../../components/shared/PosterCarousel';
import { HorizontalCarousel } from '../../components/shared/HorizontalCarousel';
import { Loader } from '../../components/loader/Loader';

export const HomeScreen = () => {
  const { top } = useSafeAreaInsets();
  const {
    isLoading,
    nowPlaying,
    popular,
    topRated,
    upcoming,
    popularPage,
    popularNextPage,
    previewNextPage,
  } = useMovies();

  if (isLoading) {
    return <Loader></Loader>;
  }

  return (
    <GestureHandlerRootView>
      <ScrollView>
        <View style={{ marginTop: top + 20, paddingBottom: 30 }}>
          {/* Principal */}
          <PosterCarousel movies={nowPlaying} />
          {/* Populares */}
          <HorizontalCarousel
            movies={popular}
            title="Populares"
            page={popularPage}
            loadNextPage={() => popularNextPage()}
            loadPreviewPage={() => previewNextPage()}
          />
          {/* Populares */}
          <HorizontalCarousel movies={topRated} title="Mejor calificadas" />
          {/* Proximamente */}
          <HorizontalCarousel movies={upcoming} title="Próximamente" />
        </View>
      </ScrollView>
    </GestureHandlerRootView>
  );
};
