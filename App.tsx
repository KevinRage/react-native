import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import Ionicons from '@react-native-vector-icons/ionicons';
import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
import { BoxObjectModelScreen } from './src/presentation/screens/BoxObjectModelScreen';
import { DimensionScreen } from './src/presentation/screens/DimensionScreen';
import { PositionScreen } from './src/presentation/screens/PositionScreen';
import { FlexScreen } from './src/presentation/screens/FlexScreen';
import { FlexDirectionScreen } from './src/presentation/screens/FlexDirectionScreen';
import { HomeWorkScreen } from './src/presentation/screens/HomeWorkScreen';

export const App = () => {
  return (
    <PaperProvider
      settings={{
        icon: props => <Ionicons {...(props as any)} />,
      }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* <HellowWorldScreen name='Kevin Andrade' /> */}
        {/* <CounterScreen></CounterScreen> */}
        {/* <CounterM3Screen /> */}
        {/* <BoxObjectModelScreen /> */}
        {/* <DimensionScreen /> */}
        {/* <PositionScreen /> */}
        {/* <FlexScreen /> */}
        {/* <FlexDirectionScreen /> */}
        <HomeWorkScreen />
      </SafeAreaView>
    </PaperProvider>
  );
};
