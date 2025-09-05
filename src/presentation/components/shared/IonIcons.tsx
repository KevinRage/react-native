import Ionicons, { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import React from 'react';

interface Props {
  name: IoniconsIconName;
  size?: number;
  color?: string;
}

export const IonIcons = ({ name, size = 20, color = 'black' }: Props) => {
  return <Ionicons name={name} size={size} color={color} />;
};
