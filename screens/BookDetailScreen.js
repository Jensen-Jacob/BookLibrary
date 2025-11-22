import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, Alert, ScrollView } from 'react-native';
import { db } from '../firebaseConfig';
import { doc, getDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { globalStyles } from '../styles/globalStyles';

export default function BookDetailScreen({ route, navigation }) {
  const { bookId } = route.params;
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      const docRef = doc(db, "books", bookId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setBook(docSnap.data());
      }
    };
    fetchBook();
  }, [bookId]);

  const handleBorrow = async () => {
    const q = query(collection(db, "books"), where("isBorrowed", "==", true));
    const querySnapshot = await getDocs(q);
    const borrowedCount = querySnapshot.size;

    if (borrowedCount >= 3) {
      Alert.alert("Limit Reached", "You cannot borrow more than 3 books at a time.");
      return;
    }

    const bookRef = doc(db, "books", bookId);
    await updateDoc(bookRef, { isBorrowed: true });
    
    Alert.alert("Success", "You have borrowed this book!");
    navigation.goBack(); 
  };

  if (!book) return <View style={globalStyles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={globalStyles.detailContainer}>
      <Image 
        source={{ uri: book.cover ? book.cover : 'https://reactnative.dev/img/tiny_logo.png' }} 
        style={globalStyles.largeCover} 
      />
      <Text style={globalStyles.detailTitle}>{book.title}</Text>
      <Text style={globalStyles.detailAuthor}>by {book.author}</Text>
      
      <Text style={globalStyles.sectionHeader}>Summary:</Text>
      <Text style={globalStyles.summaryText}>{book.summary}</Text>

      <View style={globalStyles.buttonContainer}>
        <Button title="Borrow Book" onPress={handleBorrow} color="#28a745" />
      </View>
    </ScrollView>
  );
}