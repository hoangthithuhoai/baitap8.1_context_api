import { FontAwesome } from '@expo/vector-icons'; // THÊM thư viện icon
import { Redirect, Tabs } from 'expo-router';
import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export default function TabLayout() {
  const { isLoggedIn } = useContext(AppContext);

  // NẾU CHƯA ĐĂNG NHẬP -> ĐUỔI RA MÀN HÌNH LOGIN
  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#FFA500',
      tabBarInactiveTintColor: '#888', 
      headerShown: true
    }}>
      
      {/* Tab 1: Màn hình Explorer */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explorer',
          tabBarLabel: 'Explorer',
          // Gắn icon Ly Bia
          tabBarIcon: ({ color }) => (
            <FontAwesome name="beer" size={24} color={color} />
          ),
        }}
      />
      
      {/* Tab 2: Màn hình Account */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Account',
          tabBarLabel: 'Account',
          // Gắn icon Hình Người
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={24} color={color} />
          ),
        }}
      />
      
    </Tabs>
  );
}