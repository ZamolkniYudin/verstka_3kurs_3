import React from 'react';
import { Image, StyleSheet } from 'react-native';

const UserAvatar = () => {
  return (
    <Image
      style={styles.avatar}
      source={{ uri: 'https://i.pinimg.com/1200x/3d/43/38/3d43384f0329369640d9500c85e2ec64.jpg' }}
    />
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
});

export default UserAvatar;