import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { globalStyles } from '../../themes/app-theme';
import { counterStore } from '../../store/counter-store';
import { useNavigation } from '@react-navigation/native';

export const SettingsScreen = () => {
  const navigation = useNavigation();
  const count = counterStore(counter => counter.count);
  const incrementBy = counterStore(counter => counter.incrementBy);
   useEffect(() => {
    navigation.setOptions({
      headerRight: () =>(<Text>{count}</Text>)
        
      
    });
  }, [navigation, count]);
  return (
    <View style={globalStyles.container}>
      <Pressable
        style={globalStyles.primaryButton}
        onPress={() => incrementBy(1)}
      >
        <Text>Incrementar</Text>
      </Pressable>
      <Pressable
        style={globalStyles.primaryButton}
        onPress={() => incrementBy(-1)}
      >
        <Text>Decrementar</Text>
      </Pressable>
    </View>
  );
};
