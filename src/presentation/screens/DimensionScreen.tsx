import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Dimensions } from 'react-native';

/* const { width, height } = Dimensions.get('window'); */

export const DimensionScreen = () => {
  const { width, height } = useWindowDimensions();

  return (
    <View>
      <View style={styles.container}>
        <View
          style={{
            ...styles.purpleBox,
            width: width * 0.3,
          }}
        ></View>
      </View>
      <Text>
        width: {width}, height: {height}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'red',
    width: 400,
    height: 400,
  },
  purpleBox: {
    backgroundColor: '#5856D6',
    height: '50%',
    width: '50%',
  },
});
