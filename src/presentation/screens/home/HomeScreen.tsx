import React from 'react';
import { Text, View } from 'react-native';
import { globalStyles } from '../../themes/app-theme';
import { useProfileStore } from '../../store/proifile-store';
import { counterStore } from '../../store/counter-store';

export const HomeScreen = () => {
  const name = useProfileStore(state => state.name);
  const email = useProfileStore(state => state.email);
  const count = counterStore(counter => counter.count);
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>HomeScreen</Text>
      <Text>Nombre : {name}</Text>
      <Text>Email : {email}</Text>
      <Text>Counter : {count}</Text>
    </View>
  );
};
