import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppContext } from '../../context/AppContext';

export default function ProfileScreen() {
  const { setIsLoggedIn } = useContext(AppContext);

  return (
    <View style={styles.container}>
      {/* Nửa trên màu xanh */}
      <View style={styles.headerBackground} />
      
      {/* Nửa dưới chứa thông tin */}
      <View style={styles.infoContainer}>
        <Text style={styles.name}>Hung Nguyen</Text>
        <Text style={styles.role}>Mobile developer</Text>
        <Text style={styles.desc}>
          I have above 5 years of experience in native mobile apps development, now i am learning React Native.
        </Text>

        <TouchableOpacity style={styles.signOutBtn} onPress={() => setIsLoggedIn(false)}>
          <Text style={styles.signOutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  headerBackground: { height: '35%', backgroundColor: '#00BFFF' },
  infoContainer: { flex: 1, alignItems: 'center', paddingHorizontal: 30, paddingTop: 40 },
  name: { fontSize: 26, color: '#333', marginBottom: 10 },
  role: { fontSize: 16, color: '#00BFFF', marginBottom: 20 },
  desc: { textAlign: 'center', color: '#666', fontSize: 14, lineHeight: 22, marginBottom: 40 },
  signOutBtn: { backgroundColor: '#FFA500', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 8 },
  signOutBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});