import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { globalStyles } from '../../themes/app-theme';
import { useProfileStore } from '../../store/proifile-store';

export const ProfileScreen = () => {
  const name = useProfileStore( state => state.name);
  const email = useProfileStore( state => state.email);
  const changeProfile = useProfileStore( state => state.changeProfile);
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>ProfileScreen</Text>
      <Text>Nombre : {name}</Text>
      <Text>Email : {email}</Text>
      <Pressable style={globalStyles.primaryButton}
      onPress={()=> useProfileStore.setState({name: 'Kevin'})}>
        <Text>Cambiar nombre</Text>
      </Pressable>

      <Pressable style={globalStyles.primaryButton}
      onPress={()=> useProfileStore.setState({email: 'Kevin@kevin.com'})}>
        <Text>Cambiar email</Text>
      </Pressable>

      <Pressable style={globalStyles.primaryButton}
      onPress={()=> changeProfile('Jhon', 'Jhon@email.dog')}>
        <Text>Regresar a Jhon</Text>
      </Pressable>
    </View>
  );
};
