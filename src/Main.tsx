import React from 'react'
import { BottomNavigator } from './presentation/navigators/BottomNavigator'
import { NavigationContainer } from '@react-navigation/native'

export const Main = () => {
  return (
    <NavigationContainer>
      <BottomNavigator></BottomNavigator>
    </NavigationContainer>
  )
}
