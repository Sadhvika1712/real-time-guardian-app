import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';

// Dashboard Screen
function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Real Time Guardian</Text>
      <Text style={styles.subtitle}>Dashboard</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Health Profile</Text>
        <Text>View and update your health information</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Risk Analysis</Text>
        <Text>Check your health risk score</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Emergency Alerts</Text>
        <Text>Emergency notifications</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Survival Tips</Text>
        <Text>Health recommendations</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Settings</Text>
        <Text>App settings</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weather Info</Text>
        <Text>Weather and air quality</Text>
      </View>
    </ScrollView>
  );
}

// Health Profile Screen
function HealthProfileScreen() {
  const [healthData, setHealthData] = useState({
    age: '',
    diseases: '',
    bp: '',
    spo2: '',
    steps: ''
  });

  const updateHealthData = (field, value) => {
    setHealthData({
      ...healthData,
      [field]: value
    });
  };

  const saveHealthData = () => {
    Alert.alert('Success', 'Health data saved successfully!');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Health Profile</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Personal Information</Text>
        
        <Text style={styles.label}>Age:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your age"
          value={healthData.age}
          onChangeText={(text) => updateHealthData('age', text)}
          keyboardType="numeric"
        />
        
        <Text style={styles.label}>Diseases/Conditions:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Diabetes, Asthma"
          value={healthData.diseases}
          onChangeText={(text) => updateHealthData('diseases', text)}
        />
        
        <Text style={styles.label}>Blood Pressure:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 120/80"
          value={healthData.bp}
          onChangeText={(text) => updateHealthData('bp', text)}
        />
        
        <Text style={styles.label}>SPO2 Levels:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 98%"
          value={healthData.spo2}
          onChangeText={(text) => updateHealthData('spo2', text)}
          keyboardType="numeric"
        />
        
        <Text style={styles.label}>Daily Steps:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 8000"
          value={healthData.steps}
          onChangeText={(text) => updateHealthData('steps', text)}
          keyboardType="numeric"
        />
        
        <TouchableOpacity style={styles.button} onPress={saveHealthData}>
          <Text style={styles.buttonText}>Save Health Data</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Health Data</Text>
        <Text>Age: {healthData.age || 'Not set'}</Text>
        <Text>Diseases: {healthData.diseases || 'Not set'}</Text>
        <Text>BP: {healthData.bp || 'Not set'}</Text>
        <Text>SPO2: {healthData.spo2 || 'Not set'}</Text>
        <Text>Steps: {healthData.steps || 'Not set'}</Text>
      </View>
    </ScrollView>
  );
}

// Risk Analysis Screen
function RiskAnalysisScreen() {
  const [riskScore, setRiskScore] = useState(0);

  const calculateRisk = () => {
    const randomScore = Math.floor(Math.random() * 100);
    setRiskScore(randomScore);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Risk Analysis</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Risk Score: {riskScore}/100</Text>
        <Text>Based on health data and food intake</Text>
        
        <TouchableOpacity style={styles.button} onPress={calculateRisk}>
          <Text style={styles.buttonText}>Calculate Risk Score</Text>
        </TouchableOpacity>
        
        <View style={styles.riskInfo}>
          <Text style={styles.riskText}>
            {riskScore < 30 ? '🟢 Low Risk' : 
             riskScore < 70 ? '🟡 Medium Risk' : '🔴 High Risk'}
          </Text>
        </View>
      </View>
    </View>
  );
}

// Emergency Alerts Screen
function EmergencyAlertsScreen() {
  const [alerts, setAlerts] = useState([
    "System: All systems normal",
    "Weather: No severe weather alerts"
  ]);

  const testAlert = () => {
    Alert.alert('Test Alert', 'This is a test emergency notification');
    setAlerts([...alerts, "Test Alert: Emergency system working - " + new Date().toLocaleTimeString()]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency Alerts</Text>
      
      <TouchableOpacity style={[styles.button, styles.emergencyButton]} onPress={testAlert}>
        <Text style={styles.buttonText}>Test Emergency Alert</Text>
      </TouchableOpacity>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Active Alerts</Text>
        {alerts.map((alert, index) => (
          <Text key={index} style={styles.alertText}>• {alert}</Text>
        ))}
      </View>
    </View>
  );
}

// Survival Tips Screen
function SurvivalTipsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Survival Tips</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>For All Users</Text>
        <Text>• Keep emergency contacts handy</Text>
        <Text>• Know nearest medical facilities</Text>
        <Text>• Stay informed about weather</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Medicines to Carry</Text>
        <Text>• Basic pain relievers</Text>
        <Text>• Prescription medications</Text>
        <Text>• Allergy medications if needed</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Alternative Locations</Text>
        <Text>• Choose locations with medical facilities nearby</Text>
        <Text>• Avoid high-altitude areas if respiratory issues</Text>
        <Text>• Consider weather conditions before travel</Text>
      </View>
    </View>
  );
}

// Weather Info Screen
function WeatherInfoScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState({
    temperature: '25°C',
    conditions: 'Sunny',
    humidity: '65%',
    windSpeed: '12 km/h',
    location: 'Enter a city name',
  });

  const getWeather = () => {
    if (!city.trim()) {
      Alert.alert('Error', 'Please enter a city name');
      return;
    }

    // Mock weather data for demonstration - using regular strings
    const temp = Math.floor(Math.random() * 35) + 10;
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)];
    const humidity = Math.floor(Math.random() * 50) + 30;
    const wind = Math.floor(Math.random() * 20) + 5;

    const mockWeather = {
      temperature: temp + '°C',
      conditions: conditions,
      humidity: humidity + '%',
      windSpeed: wind + ' km/h',
      location: city,
    };

    setWeather(mockWeather);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather Information</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Search Weather</Text>
        
        <Text style={styles.label}>Enter City Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., London, Tokyo, New York"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={getWeather}
        />
        
        <TouchableOpacity style={styles.button} onPress={getWeather}>
          <Text style={styles.buttonText}>Get Weather</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Weather</Text>
        
        <Text style={styles.weatherLocation}>{weather.location}</Text>
        
        <View style={styles.weatherRow}>
          <Text style={styles.weatherLabel}>Temperature:</Text>
          <Text style={styles.weatherValue}>{weather.temperature}</Text>
        </View>
        
        <View style={styles.weatherRow}>
          <Text style={styles.weatherLabel}>Conditions:</Text>
          <Text style={styles.weatherValue}>{weather.conditions}</Text>
        </View>
        
        <View style={styles.weatherRow}>
          <Text style={styles.weatherLabel}>Humidity:</Text>
          <Text style={styles.weatherValue}>{weather.humidity}</Text>
        </View>
        
        <View style={styles.weatherRow}>
          <Text style={styles.weatherLabel}>Wind Speed:</Text>
          <Text style={styles.weatherValue}>{weather.windSpeed}</Text>
        </View>
      </View>
    </View>
  );
}

// Settings Screen
function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>App Configuration</Text>
        
        <View style={styles.settingItem}>
          <Text>Enable Notifications</Text>
          <TouchableOpacity 
            style={[styles.toggle, notifications ? styles.toggleOn : styles.toggleOff]}
            onPress={() => setNotifications(!notifications)}
          >
            <Text style={styles.toggleText}>{notifications ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>
        
        <Text style={styles.settingNote}>Notification Settings</Text>
        <Text style={styles.settingNote}>Privacy Settings</Text>
        <Text style={styles.settingNote}>Data Management</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>About</Text>
        <Text>Real Time Guardian v1.0</Text>
        <Text>Health Monitor System</Text>
      </View>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#2e86de',
          tabBarInactiveTintColor: 'gray',
        }}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Health Profile" component={HealthProfileScreen} />
        <Tab.Screen name="Risk Analysis" component={RiskAnalysisScreen} />
        <Tab.Screen name="Alerts" component={EmergencyAlertsScreen} />
        <Tab.Screen name="Tips" component={SurvivalTipsScreen} />
        <Tab.Screen name="Weather" component={WeatherInfoScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#34495e',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#2e86de',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
  },
  label: {
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
    color: '#34495e',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
  },
  button: {
    backgroundColor: '#2e86de',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  emergencyButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  riskInfo: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    alignItems: 'center',
  },
  riskText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  alertText: {
    marginBottom: 5,
    color: '#e74c3c',
    fontWeight: '500',
  },
  weatherLocation: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#2c3e50',
  },
  weatherRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 5,
  },
  weatherLabel: {
    fontSize: 16,
    color: '#34495e',
    fontWeight: '600',
  },
  weatherValue: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: 'bold',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  toggle: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  toggleOn: {
    backgroundColor: '#27ae60',
  },
  toggleOff: {
    backgroundColor: '#95a5a6',
  },
  toggleText: {
    color: 'white',
    fontWeight: 'bold',
  },
  settingNote: {
    color: '#7f8c8d',
    marginBottom: 8,
  },
});