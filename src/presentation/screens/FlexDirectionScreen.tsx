import React from 'react';
import { StyleSheet, View } from 'react-native';

export const FlexDirectionScreen = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.box, styles.box1]}></View>
      <View style={[styles.box, styles.box2]}></View>
      <View style={[styles.box, styles.box3]}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  box: {
    width: 100,
    height: 100,
  },
  box1: {
    backgroundColor: 'green',
  },
  box2: {
    backgroundColor: 'blue',
  },
  box3: {
    backgroundColor: 'purple',
  },
});
