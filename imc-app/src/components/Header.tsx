import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>IMC - App</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: 24,
    paddingBottom: 16,
    alignItems: 'center',
    backgroundColor: 'transparent'
  },
  title: {
    color: '#ef476f', // tom de rosa avermelhado (similar à imagem)
    fontSize: 20,
    fontWeight: '700'
  }
});

export default Header;
