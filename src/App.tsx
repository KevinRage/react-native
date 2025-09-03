import { StatusBar, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalculatorScreen } from './presentation/screens/CalculatorScreen';
import { styles } from './config/themes/app-theme';
import { useEffect } from 'react';

export const App = () => {

  return (
    
    <View style={styles.background}>
     
      <StatusBar barStyle={'light-content'} backgroundColor={'black'} />
      <CalculatorScreen />
    </View>
  );
};
