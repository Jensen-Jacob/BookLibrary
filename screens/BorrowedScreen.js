import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, Button, Alert } from 'react-native';
import { db } from '../firebaseConfig'; 
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { globalStyles } from '../styles/globalStyles';

export default function BorrowedScreen() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "books"), where("isBorrowed", "==", true));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const booksArray = [];
      querySnapshot.forEach((doc) => {
        booksArray.push({ ...doc.data(), id: doc.id });
      });
      setBorrowedBooks(booksArray);
    });
    return () => unsubscribe();
  }, []);

  const handleReturn = async (id) => {
    try {
      const bookRef = doc(db, "books", id);
      await updateDoc(bookRef, { isBorrowed: false });
      Alert.alert("Returned", "Book has been returned to the library.");
    } catch (error) {
      console.error("Error returning book: ", error);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.headerText}>Borrowed Books ({borrowedBooks.length}/3)</Text>

      {borrowedBooks.length === 0 ? (
        <Text style={globalStyles.emptyText}>You dont have any books borrowed at the moment.</Text>
      ) : (
        <FlatList
          data={borrowedBooks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={globalStyles.contentContainer}
          renderItem={({ item }) => (
            <View style={globalStyles.card}>
              <Image 
                source={{ uri: item.cover ? item.cover : 'https://reactnative.dev/img/tiny_logo.png' }} 
                style={globalStyles.cardImage} 
              />
              <View style={globalStyles.cardInfo}>
                <Text style={globalStyles.cardTitle}>{item.title}</Text>
                <Button title="Return Book" onPress={() => handleReturn(item.id)} color="#d9534f" />
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}