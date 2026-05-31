import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const MenuButton = ({ onButtonPress }) => {
  return (
    <View style={styles.menuContainer}>
      <TouchableOpacity onPress={() => onButtonPress('Species')} style={styles.menuButton}>
        <Text style={styles.buttonText}>Species</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onButtonPress('EventsAndCamps')} style={styles.menuButton}>
        <Text style={styles.buttonText}>Events</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onButtonPress('RentTheAquarium')} style={styles.menuButton}>
        <Text style={styles.buttonText}>Rent</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onButtonPress('Education')} style={styles.menuButton}>
        <Text style={styles.buttonText}>Education</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onButtonPress('Conservation')} style={styles.menuButton}>
        <Text style={styles.buttonText}>Conservation</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  menuContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  menuButton: {
    backgroundColor: 'blue',
    padding: 10,
    marginBottom: 5,
    width: 100,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
  },
});

export default MenuButton;
