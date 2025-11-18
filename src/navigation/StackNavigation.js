import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import KanbanBoardScreen from '../screens/KanbanBoardScreen';
import TaskListScreen from '../screens/TaskListScreen';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="KanbanBoard" component={KanbanBoardScreen} />
      <Stack.Screen 
        name="TaskList" 
        component={TaskListScreen}
        options={{headerShown: true}}
      />
    </Stack.Navigator>
  );
};

export default StackNavigation;

