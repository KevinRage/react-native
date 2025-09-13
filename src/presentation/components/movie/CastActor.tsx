import React from 'react';
import { ActorsMovieModel } from '../../../core/models/movie.model';
import { Image, StyleSheet, Text, View } from 'react-native';

interface Props {
  actor: ActorsMovieModel;
}

export const CastActor = ({ actor }: Props) => {
  return (
    <View style={style.container}>
      <Image source={{ uri: actor.avatar }} style={style.actorPhoto}></Image>
      <View style={style.actorInfo}>
        <Text style={{ fontSize: 15, fontWeight: 'bold' }}>{actor.name}</Text>
        <Text style={{ fontSize: 12, opacity: 0.7 }}>{actor.character}</Text>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    marginRight: 10,
    paddingLeft: 10,
    display: 'flex',
    flexDirection: 'column',
    width: 100,
  },
  actorInfo: {
    marginLeft: 10,
    marginTop: 4,
  },
  actorPhoto: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
});
