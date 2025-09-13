import React, { useEffect, useRef } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  View,
} from 'react-native';
import { MovieModel } from '../../../core/models/movie.model';
import { FlatList } from 'react-native-gesture-handler';
import { MoviePoster } from './MoviePoster';

interface Props {
  movies: MovieModel[];
  title?: string;
  loadNextPage?: () => void;
  loadPreviewPage?: () => void;
  page?: number;
}

export const HorizontalCarousel = ({
  movies,
  title,
  loadNextPage,
  loadPreviewPage,
  page = 1,
}: Props) => {
  const isLoading = useRef(false);

  useEffect(() => {
    setTimeout(() => {
      isLoading.current = false;
    }, 200);
  }, [movies]);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isLoading.current) return;
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;

    console.log(contentOffset, layoutMeasurement, contentSize)

    const isEndReached =
      contentOffset.x + layoutMeasurement.width + 560 >= contentSize.width;
    /* const isStartReached = contentOffset.x - layoutMeasurement.width - 300 <= 0; */
    if (isEndReached) {
      console.log(contentOffset, layoutMeasurement, contentSize);
      isLoading.current = true;
      loadNextPage && loadNextPage();
    }

    /*   if(isStartReached && page > 1) {
      console.log('init')
      isLoading.current = true;
      loadPreviewPage && loadPreviewPage();
    } */
  };

  return (
    <View style={{ height: title ? 260 : 220 }}>
      {title && (
        <Text
          style={{
            fontSize: 30,
            fontWeight: '300',
            marginLeft: 10,
            marginBottom: 10,
          }}
        >
          {title}
        </Text>
      )}
      <FlatList
        data={movies}
        renderItem={({ item }) => (
          <MoviePoster movie={item} width={140} height={200} />
        )}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        keyExtractor={item => item.id.toString()}
        onScroll={onScroll}
      />
    </View>
  );
};
