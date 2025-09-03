import React from 'react';
import { FlexAlignType, Pressable, Text } from 'react-native';
import { colors, styles } from '../../config/themes/app-theme';

interface Props {
  label: string;
  color?: string;
  doubleSize?: boolean;
  blackText?: boolean;
  onPress: () => void;
}

export const CalculatorButton = ({
  label,
  color = colors.darkGray,
  doubleSize,
  blackText,
  onPress
}: Props) => {
  return (
    <Pressable
      onPress={ () => onPress()}
      style={({ pressed }) => ({
        ...styles.button,
        backgroundColor: color,
        width: doubleSize ? 180 : 80,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text
        style={{ ...styles.buttonText, color: blackText ? 'black' : 'white' }}
      >
        {label}
      </Text>
    </Pressable>
  );
};
