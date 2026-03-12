import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { FoodProvider } from './src/context/FoodContext';
import TodayScreen from './src/screens/TodayScreen';
import AddEntryScreen from './src/screens/AddEntryScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import DayDetailScreen from './src/screens/DayDetailScreen';
import StatsScreen from './src/screens/StatsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TodayStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TodayMain" component={TodayScreen} />
      <Stack.Screen
        name="AddEntry"
        component={AddEntryScreen}
        options={{
          headerShown: false,
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}

function HistoryStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#F2F2F7', elevation: 0, shadowOpacity: 0 },
        headerTintColor: '#007AFF',
        headerTitleStyle: { fontWeight: '600', color: '#1C1C1E' },
      }}
    >
      <Stack.Screen name="HistoryMain" component={HistoryScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="DayDetail"
        component={DayDetailScreen}
        options={{ title: 'Day Detail' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <FoodProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: '#8E8E93',
            tabBarStyle: {
              backgroundColor: '#fff',
              borderTopColor: '#E5E5EA',
              paddingBottom: 6,
              paddingTop: 6,
              height: 60,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
            },
            tabBarIcon: ({ focused, color, size }) => {
              const icons = {
                Today: focused ? 'today' : 'today-outline',
                History: focused ? 'calendar' : 'calendar-outline',
                Stats: focused ? 'bar-chart' : 'bar-chart-outline',
              };
              return <Ionicons name={icons[route.name]} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Today" component={TodayStack} />
          <Tab.Screen name="History" component={HistoryStack} />
          <Tab.Screen name="Stats" component={StatsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </FoodProvider>
  );
}
