import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { Navigator } from './presentation/navigation/Navigator';

export const App = () => {
  return (
    <NavigationContainer>
      <Navigator></Navigator>
    </NavigationContainer>
  );
};
