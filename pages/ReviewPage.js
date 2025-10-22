import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { styles } from '../styles';
import axios from 'axios';

export default function ReviewPage({ route, navigation }) {
    const { formData } = route.params;

    const handleSubmit = async () => {
        try {
            const response = await axios.post("http://192.168.30.226:8000/api/add/students/", formData);
            Alert.alert("Success", "Student added successfully");
            navigation.navigate('StudentList');
        } catch (error) {
            Alert.alert("Error", JSON.stringify(error.response?.data || "Something went wrong"));
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Review Student Information</Text>
            
            <View style={styles.card}>
                <Text style={styles.cardText}>Student ID: {formData.student_id}</Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.cardText}>Full Name: {formData.full_name}</Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.cardText}>Course: {formData.course}</Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.cardText}>Year Level: {formData.year_level}</Text>
            </View>

            <View>
                <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                    <Text style={styles.buttonText}>Go Back to Edit</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
