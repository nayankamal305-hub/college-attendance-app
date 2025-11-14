import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Location from 'expo-location';

const GEOFENCE_RADIUS = 50; // meters
const CLASSROOM_LOCATION = { latitude: 18.5678, longitude: 73.9146 }; // sample (Pune)
const CLASS_TIME = { start: '09:30', end: '11:00' };

export default function AttendanceGeofence({ userId, subjectId }) {
  const [locationGranted, setLocationGranted] = useState(false);
  const [isPresent, setIsPresent] = useState(false);
  const [attendanceMarked, setAttendanceMarked] = useState(false);

  useEffect(() => {
    const askPermissionAndTrack = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      setLocationGranted(status === 'granted');
      if (status === 'granted') {
        checkGeofence();
        Location.watchPositionAsync(
          { accuracy: Location.Accuracy.Highest, timeInterval: 60000 },
          pos => {
            checkGeofence(pos.coords);
          }
        );
      } else {
        Alert.alert('Permission needed for attendance tracking');
      }
    };
    askPermissionAndTrack();
  }, []);

  function inClassTime() {
    // Check if current time is in CLASS_TIME range
    const now = new Date();
    const start = new Date(now);
    start.setHours(...CLASS_TIME.start.split(':'));
    const end = new Date(now);
    end.setHours(...CLASS_TIME.end.split(':'));
    return now >= start && now <= end;
  }

  function checkGeofence(coords) {
    if (!inClassTime()) return;
    const { latitude, longitude } = coords || {};
    if (!latitude || !longitude) return;
    const dist = Location.distance(
      { latitude, longitude },
      CLASSROOM_LOCATION
    );
    if (dist <= GEOFENCE_RADIUS) {
      setIsPresent(true);
      if (!attendanceMarked) {
        saveAttendance('present');
      }
    } else {
      setIsPresent(false);
      if (attendanceMarked) {
        saveAttendance('absent');
        Alert.alert('Absent: You left the classroom during class');
      }
    }
  }

  function saveAttendance(status) {
    // Mark in DB via API
    axios.post('https://your-api-url/attendance', {
      userId,
      subjectId,
      status,
      timestamp: new Date().toISOString()
    });
    setAttendanceMarked(status === 'present');
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {!locationGranted ? (
        <Text>Waiting for location permission...</Text>
      ) : (
        <Text>
          {isPresent ? 'Present' : 'Absent'} (live)
        </Text>
      )}
    </View>
  );
}
