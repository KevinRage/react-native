import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
import Ionicons from '@react-native-vector-icons/ionicons';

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
        <CounterM3Screen />
      </SafeAreaView>
    </PaperProvider>
  );
};
