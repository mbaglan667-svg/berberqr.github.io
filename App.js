// App.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Button, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DateTimePicker from '@react-native-community/datetimepicker';

const Tab = createBottomTabNavigator();

// --- HomeScreen ---
function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Bugünkü Randevular</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Ali Veli</Text>
        <Text>Saç Kesimi – 14:00</Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Yeni Randevu Al</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// --- BookingScreen ---
function BookingScreen() {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  return (
    <View style={styles.centerContainer}>
      <Text style={styles.title}>Randevu Tarihi Seç</Text>
      <Button title="Tarih Seç" onPress={() => setShowPicker(true)} />
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
      <Text style={styles.selectedDate}>Seçilen Tarih: {date.toLocaleDateString()}</Text>
    </View>
  );
}

// --- PricesScreen ---
function PricesScreen() {
  const services = [
    { name: 'Saç Kesimi', price: '50₺' },
    { name: 'Tıraş', price: '30₺' },
    { name: 'Saç Boyama', price: '100₺' },
  ];

  return (
    <ScrollView style={styles.container}>
      {services.map((s, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.name}>{s.name}</Text>
          <Text style={styles.price}>{s.price}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

// --- ProfileScreen ---
function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profilim</Text>
      <Text>İsim: Mustafa</Text>
      <Text>Email: mbaglan667@gmail.com</Text>
    </View>
  );
}

// --- App ---
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Booking" component={BookingScreen} />
        <Tab.Screen name="Prices" component={PricesScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { padding: 16, backgroundColor: '#f1f1f1', borderRadius: 10, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between' },
  cardTitle: { fontSize: 18, fontWeight: '600' },
  button: { backgroundColor: '#ff6b00', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  selectedDate: { marginTop: 20, fontSize: 16 },
  name: { fontSize: 16 },
  price: { fontWeight: 'bold' },
});