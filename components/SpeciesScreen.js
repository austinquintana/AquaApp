import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const SpeciesScreen = ({ navigation }) => {
  return (
    <View>
      <Text>Species Screen</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <View style={{ backgroundColor: 'green', padding: 10 }}>
          <Text style={{ color: 'white' }}>Go back to Home</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default SpeciesScreen;
