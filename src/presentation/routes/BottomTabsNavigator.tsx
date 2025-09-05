import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Tab1Screen } from '../screens/tabs/Tab1Screen';
import { Tab2Screen } from '../screens/tabs/Tab2Screen';
import { Tab3Screen } from '../screens/tabs/Tab3Screen';
import { globalColors } from '../theme/theme';
import { Text } from 'react-native';
import { TopTabsNavigator } from './TopTabsNavigator';
import { StackNavigator } from './StackNavigator';
import { IonIcons } from '../components/shared/IonIcons';

const Tab = createBottomTabNavigator();

export const BottomTabsNavigator = () => {
  return (
    <Tab.Navigator
    screenOptions={{
      sceneStyle: {
        backgroundColor: globalColors.background
      },
      tabBarLabelStyle: {
        marginBottom: 5
      },
      headerStyle:{
        elevation: 0
      }

    }}
    
    >
      <Tab.Screen name="Tab1" options={{ tabBarIcon: ({color}) => (<IonIcons color={color} name='home-outline' />) }} component={Tab1Screen} />
      <Tab.Screen name="Tab2" options={{ tabBarIcon: ({color}) => (<IonIcons color={color} name='accessibility-outline' />) }} component={TopTabsNavigator} />
      <Tab.Screen name="Tab3" options={{ tabBarIcon: ({color}) => (<IonIcons color={color} name='cart-outline' />) }} component={StackNavigator} />
    </Tab.Navigator>
  );
}