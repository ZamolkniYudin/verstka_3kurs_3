import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UserInfo = () => {
  return (
    <View style={styles.textContainer}>
      <Text style={styles.name}>Артемий Юдин</Text>
      <Text style={styles.title}>Junior Frontend Developer</Text>
      <Text style={styles.bio}>
        Изучаю JavaScript, умею работать с инструментами для сборки, читаю рэп
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  textContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default UserInfo;