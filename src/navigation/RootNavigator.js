import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../styles/colors';

import Landing from '../screens/Landing/Landing';
import Dashboard from '../screens/Dashboard/Dashboard';
import Technician from '../screens/Technician/Technician';
import Logs from '../screens/Logs/Logs';
import About from '../screens/About/About';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.surface[800],
          borderTopColor: COLORS.neon.green + '30',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 65,
        },
        tabBarActiveTintColor: COLORS.neon.green,
        tabBarInactiveTintColor: COLORS.text.muted,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Dashboard') iconName = 'chart-line';
          else if (route.name === 'Technician') iconName = 'cpu-64-bit';
          else if (route.name === 'Logs') iconName = 'file-document';
          else if (route.name === 'About') iconName = 'information';
          return (
            <MaterialCommunityIcons name={iconName} size={size} color={color} />
          );
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={Landing} options={{ title: 'Home' }} />
      <Tab.Screen name="Dashboard" component={Dashboard} options={{ title: 'Dashboard' }} />
      <Tab.Screen name="Technician" component={Technician} options={{ title: 'Tech' }} />
      <Tab.Screen name="Logs" component={Logs} options={{ title: 'Logs' }} />
      <Tab.Screen name="About" component={About} options={{ title: 'About' }} />
    </Tab.Navigator>
  );
}
