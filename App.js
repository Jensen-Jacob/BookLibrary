import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookListScreen from './screens/BookListScreen';
import BookDetailScreen from './screens/BookDetailScreen';
import BorrowedScreen from './screens/BorrowedScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#007AFF' }, headerTintColor: '#fff' }}>
        <Stack.Screen 
          name="BookList" 
          component={BookListScreen} 
          options={{ title: 'BookLibrary' }} 
        />
        <Stack.Screen 
          name="BookDetail" 
          component={BookDetailScreen} 
          options={{ title: 'Book Details' }} 
        />
        <Stack.Screen 
          name="Borrowed" 
          component={BorrowedScreen} 
          options={{ title: 'My Books' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}