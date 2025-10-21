import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles';

const HomePage = ({ navigation }) => {
  return (
    <View style={styles.centerContainer}>
      <Text style={styles.title}>Student Axios App</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('StudentList')}
      >
        <Text style={styles.buttonText}>View Students</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('AddStudent')}
      >
        <Text style={styles.buttonText}>Add Student</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomePage;