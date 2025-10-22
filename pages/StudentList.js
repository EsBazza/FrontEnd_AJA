import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { styles } from '../styles';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    setLoading(true);
    setError(null);
    axios
      .get('http://192.168.30.226:8000/api/view/students/')
      .then(res => {
        setStudents(res.data || []);
      })
      .catch(err => {
        setError('Failed to fetch students');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyList}>No students found</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {item.full_name}
            </Text>
            <Text style={styles.cardText}>
              Student ID: {item.student_id}
            </Text>
            <Text style={styles.cardText}>
              Course: {item.course}
            </Text>
            <Text style={styles.cardText}>
              Year Level: {item.year_level}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default StudentList;