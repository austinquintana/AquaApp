import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const RentTheAquariumScreen = ({ navigation }) => {
  return (
    <View>
      <Text>Rent the Aquarium</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <View style={{ backgroundColor: 'blue', padding: 10 }}>
          <Text style={{ color: 'white' }}>Go back to Home</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Species')}>
        <View style={{ backgroundColor: 'green', padding: 10 }}>
          <Text style={{ color: 'white' }}>Go to Species</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('EventsAndCamps')}>
        <View style={{ backgroundColor: 'orange', padding: 10 }}>
          <Text style={{ color: 'white' }}>Go to Events and Camps</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Education')}>
        <View style={{ backgroundColor: 'purple', padding: 10 }}>
          <Text style={{ color: 'white' }}>Go to Education</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Conservation')}>
        <View style={{ backgroundColor: 'red', padding: 10 }}>
          <Text style={{ color: 'white' }}>Go to Conservation</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default RentTheAquariumScreen;



