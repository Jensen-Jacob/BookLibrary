import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, Button } from 'react-native';
import { db } from '../firebaseConfig'; 
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { globalStyles } from '../styles/globalStyles';

export default function BookListScreen({ navigation }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "books"), where("isBorrowed", "==", false));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const booksArray = [];
      querySnapshot.forEach((doc) => {
        booksArray.push({ ...doc.data(), id: doc.id });
      });
      setBooks(booksArray);
    });
    return () => unsubscribe();
  }, []);

  return (
    <View style={globalStyles.container}>
      <Button 
        title="Your Books" 
        onPress={() => navigation.navigate('Borrowed')}
        color="#007AFF"
      />
      
      <Text style={globalStyles.headerText}>Available Books</Text>

      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        contentContainerStyle={globalStyles.contentContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={globalStyles.card} 
            onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
          >
            <Image 
              source={{ uri: item.cover ? item.cover : 'https://reactnative.dev/img/tiny_logo.png' }} 
              style={globalStyles.cardImage} 
            />
            <View style={globalStyles.cardInfo}>
              <Text style={globalStyles.cardTitle}>{item.title}</Text>
              <Text style={globalStyles.cardAuthor}>by {item.author}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}