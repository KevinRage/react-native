import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { AboutScreen } from '../screens/about/AboutScreen';
import { IonIcons } from '../components/shared/IonIcons';

const Tab = createMaterialTopTabNavigator();

export const TopTabsNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen options={{tabBarIcon: ({color}) => <IonIcons name='person-outline' color={color}></IonIcons>}} name="Profile" component={ProfileScreen} />
      <Tab.Screen options={{tabBarIcon: ({color}) => <IonIcons name='game-controller-outline' color={color}></IonIcons>}} name="About Me" component={AboutScreen} />
    </Tab.Navigator>
  );
}