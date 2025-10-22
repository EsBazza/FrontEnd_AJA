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

  const handleSubmit = () => {
    if (!formData.student_id || !formData.full_name || !formData.course || !formData.year_level) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Navigate to ReviewPage with formData
    navigation.navigate('ReviewPage', { 
      formData: {
        student_id: formData.student_id,
        full_name: formData.full_name,
        course: formData.course,
        year_level: parseInt(formData.year_level)
      }
    });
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
          <Text style={styles.buttonText}>Review & Submit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AddStudent;