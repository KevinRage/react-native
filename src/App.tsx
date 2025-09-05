import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { StackNavigator } from './presentation/routes/StackNavigator';
import { SiteMenuNavigator } from './presentation/routes/SiteMenuNavigator';
import { BottomTabsNavigator } from './presentation/routes/BottomTabsNavigator';

export const App = () => {
  return (
    <NavigationContainer>
      {/* <StackNavigator></StackNavigator> */}
      <SiteMenuNavigator></SiteMenuNavigator>
      {/* <BottomTabsNavigator /> */}
    </NavigationContainer>
  );
};
