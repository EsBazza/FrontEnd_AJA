import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import axios from 'axios';
import { styles } from '../styles';

const AddStudent = ({ navigation }) => {
  const [formData, setFormData] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.student_id || !formData.full_name || !formData.course || !formData.year_level) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    console.log('Submitting data:', formData);

    try {
      const response = await axios.post(
        'http://192.168.30.226:8000/api/add/students/', 
        {
          student_id: formData.student_id,
          full_name: formData.full_name,
          course: formData.course,
          year_level: parseInt(formData.year_level)
        },
        {
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );
      console.log('Response:', response.data);
      Alert.alert('Success', 'Student added successfully!');
      
      // Clear form
      setFormData({
        student_id: '',
        full_name: '',
        course: '',
        year_level: ''
      });
      
      // Navigate back to student list
      navigation.navigate('StudentList');
    } catch (error) {
      console.log('Error details:', error);
      console.log('Error response:', error.response);
      console.log('Error data:', error.response?.data);
      Alert.alert('Error', JSON.stringify(error.response?.data || 'Something went wrong'));
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.heading}>Add New Student</Text>
        
        <Text style={styles.label}>Student ID</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter student ID"
          value={formData.student_id}
          onChangeText={(value) => handleChange('student_id', value)}
        />

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter full name"
          value={formData.full_name}
          onChangeText={(value) => handleChange('full_name', value)}
        />

        <Text style={styles.label}>Course</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter course"
          value={formData.course}
          onChangeText={(value) => handleChange('course', value)}
        />

        <Text style={styles.label}>Year Level</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter year level (1-4)"
          value={formData.year_level}
          onChangeText={(value) => handleChange('year_level', value)}
          keyboardType="numeric"
        />

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Add Student</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AddStudent;