import React from 'react';
import { StyleSheet, View } from 'react-native';

export const FlexScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.box1}></View>
      <View style={styles.box2}></View>
      <View style={styles.box3}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'gray',
  },
  box1: {
    backgroundColor: 'green',
    flex: 1,
  },
  box2: {
    backgroundColor: 'blue',
    flex: 1,
  },
  box3: {
    backgroundColor: 'purple',
    flex: 1,
  },
});
