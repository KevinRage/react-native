import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { StackNavigator } from './StackNavigator';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { globalColors } from '../theme/theme';
import { useWindowDimensions, View } from 'react-native';
import { BottomTabsNavigator } from './BottomTabsNavigator';
import { IonIcons } from '../components/shared/IonIcons';

const Drawer = createDrawerNavigator();

export const SiteMenuNavigator = () => {
  const dimensions = useWindowDimensions();

  return (
    <Drawer.Navigator
      drawerContent={props => (
        <CustomDrawerContent {...props}></CustomDrawerContent>
      )}
      screenOptions={{
        drawerType: dimensions.width >= 758 ? 'permanent' : 'slide',
        headerShown: false,
        drawerActiveBackgroundColor: globalColors.primary,
        drawerActiveTintColor: 'white',
        drawerInactiveTintColor: globalColors.primary,
        drawerItemStyle: {
          borderRadius: 100,
          paddingHorizontal: 20,
        },
      }}
    >
      {/* <Drawer.Screen name="StackNavigator" component={StackNavigator} /> */}
      <Drawer.Screen options={{drawerIcon: ({color}) => <IonIcons name='id-card-outline' color={color}></IonIcons>}} name="Tabs" component={BottomTabsNavigator} />
      <Drawer.Screen options={{drawerIcon: ({color}) => <IonIcons name='person-outline' color={color}></IonIcons>}} name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
};

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView>
      <View
        style={{
          backgroundColor: globalColors.primary,
          height: 200,
          margin: 30,
          borderRadius: 50,
        }}
      />
      <DrawerItemList {...props}></DrawerItemList>
    </DrawerContentScrollView>
  );
};
