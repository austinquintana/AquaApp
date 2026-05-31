import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen      from './SplashScreen';
import HomeScreen        from './HomeScreen';
import HabitatScreen     from './HabitatScreen';
import AnimalDetailScreen from './AnimalDetailScreen';
import MapScreen         from './MapScreen';
import TicketsScreen     from './TicketsScreen';
import ScheduleScreen    from './ScheduleScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, cardStyle: { backgroundColor: '#111' } }}
      >
        <Stack.Screen name="Splash"       component={SplashScreen}       />
        <Stack.Screen name="Explore"      component={HomeScreen}          />
        <Stack.Screen name="Habitat"      component={HabitatScreen}       />
        <Stack.Screen name="AnimalDetail" component={AnimalDetailScreen}  />
        <Stack.Screen name="Map"          component={MapScreen}           />
        <Stack.Screen name="Tickets"      component={TicketsScreen}       />
        <Stack.Screen name="Schedule"     component={ScheduleScreen}      />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
