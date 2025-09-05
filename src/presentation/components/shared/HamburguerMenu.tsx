import { DrawerActions, useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react'
import { Pressable } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import { IonIcons } from './IonIcons';
import { globalColors } from '../../theme/theme';

export const HamburguerMenu = () => {

   const navigation = useNavigation();
  
    useEffect(() => {
      navigation.setOptions({
        headerLeft: () => (
          <Pressable
            onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
          >
            <IonIcons color={globalColors.primary} name='menu-outline' />
          </Pressable>
        ),
      });
    }, [navigation]);

  return (
    <></>
  )
}
