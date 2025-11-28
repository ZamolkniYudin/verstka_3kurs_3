import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UserSkills = () => {
  const skills = ['JavaScript', 'React Native', 'Node.js', 'HTML', 'CSS', 'UX/UI', 'Git'];

  return (
    <View style={styles.skillsContainer}>
      {skills.map((skill, index) => (
        <View key={index} style={styles.skill}>
          <Text style={styles.skillText}>{skill}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  skill: {
    backgroundColor: '#f0f8ff',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
  },
  skillText: {
    fontSize: 14,
    color: '#6686a1ff',
  },
});

export default UserSkills;