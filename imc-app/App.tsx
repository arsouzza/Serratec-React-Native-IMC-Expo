import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Header from './src/components/Header';
import Main from './src/components/Main';
import { StatusBar } from 'expo-status-bar';

export default function App(): JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Header />
      <Main />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6'
  }
});
