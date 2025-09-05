import { DrawerActions, useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react'
import { Pressable, Text, View } from 'react-native'
import { HamburguerMenu } from '../../components/shared/HamburguerMenu';

export const Tab2Screen = () => {

  return (
    <View>
      <HamburguerMenu />
      <Text>Tab2Screen</Text>
    </View>
  )
}
