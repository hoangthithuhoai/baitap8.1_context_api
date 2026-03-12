import { Redirect } from 'expo-router'; // Dùng Redirect để chuyển trang an toàn
import React, { useContext } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppContext } from '../context/AppContext';

export default function SignInScreen() {
  // Lấy cả 2 biến isLoggedIn và setIsLoggedIn từ Context
  const { isLoggedIn, setIsLoggedIn } = useContext(AppContext);

  // LOGIC ĐIỀU HƯỚNG: Nếu đã đăng nhập -> Tự động đá sang màn hình Tabs
  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  // Nếu chưa đăng nhập -> Hiển thị Form Sign In
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Sign In</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Email ID</Text>
        <TextInput placeholder="Enter your email here!" style={styles.input} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput placeholder="Enter your password here!" secureTextEntry style={styles.input} />
        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      {/* NÚT SIGN IN - Bấm vào là đổi state thành true */}
      <TouchableOpacity style={styles.signInBtn} onPress={() => setIsLoggedIn(true)}>
        <Text style={styles.signInBtnText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or sign in with</Text>

      <View style={styles.socialRow}>
        <TouchableOpacity style={[styles.socialBtn, styles.googleBtn]}>
          <Text style={styles.googleText}>G Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialBtn, styles.fbBtn]}>
          <Text style={styles.fbText}>f Facebook</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.signUpRow}>
        <Text>Not yet a member? </Text>
        <TouchableOpacity><Text style={styles.signUpText}>Sign Up</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Giữ nguyên giao diện CSS chuẩn thiết kế của bạn
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20, justifyContent: 'center' },
  headerTitle: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  formGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#333', marginBottom: 8, fontWeight: '500' },
  input: { backgroundColor: '#f5f5f5', borderRadius: 8, padding: 15, borderWidth: 1, borderColor: '#ddd' },
  forgotText: { textAlign: 'right', color: '#FFA500', marginTop: 10, fontWeight: '500' },
  signInBtn: { backgroundColor: '#FFA500', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  signInBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  orText: { textAlign: 'center', marginVertical: 20, color: '#666' },
  socialRow: { flexDirection: 'row', justifyContent: 'space-between' },
  socialBtn: { flex: 0.48, padding: 15, borderRadius: 8, alignItems: 'center', borderWidth: 1 },
  googleBtn: { backgroundColor: '#fff', borderColor: '#ddd' },
  fbBtn: { backgroundColor: '#3b5998', borderColor: '#3b5998' },
  googleText: { color: '#333', fontWeight: 'bold' },
  fbText: { color: '#fff', fontWeight: 'bold' },
  signUpRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  signUpText: { color: '#FFA500', fontWeight: 'bold' }
});