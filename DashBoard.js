import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomePage from './pages/HomePage';
import StudentList from './pages/StudentList';
import AddStudent from './pages/AddStudent';

const Stack = createNativeStackNavigator();

export default function Dashboard() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomePage}
          options={{ title: 'Student Axios App' }}
        />
        <Stack.Screen 
          name="StudentList" 
          component={StudentList}
          options={{ title: 'All Students' }}
        />
        <Stack.Screen 
          name="AddStudent" 
          component={AddStudent}
          options={{ title: 'Add New Student' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};