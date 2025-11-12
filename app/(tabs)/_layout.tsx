import { useAuths } from '@/hooks/useAuths';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

const _layout = () => {
  const { isAuthenticated } = useAuths() as any;

  if (!isAuthenticated) {
    return <Redirect href="/auth" />;
  }

  return (
    <Tabs screenOptions={{
      headerStyle: { 
        backgroundColor: '#f5f5f5' 
      },
      headerShadowVisible: false,
      headerTitleStyle: { fontWeight: 'bold' },
      tabBarActiveTintColor: '#6200ee',
      tabBarInactiveTintColor: '#666666',
      tabBarLabelStyle: { fontSize: 14 },
      tabBarStyle: { 
        backgroundColor: '#f5f5f5',
        // paddingBottom: 5, 
        // height: 60,
        borderWidth:0, 
        borderTopWidth:0,
        elevation:0
      },
    }}>
      <Tabs.Screen name="index" options={{ 
        title: 'Home',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="calendar" color={color} size={size} />
        ),
      }} />
      <Tabs.Screen 
        name="streaks" 
        options={{ 
          title: 'Streaks',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="chart-line" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="add-habit"
        options={{
          title: "Add Habit",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="plus-circle"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})