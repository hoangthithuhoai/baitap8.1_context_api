import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


export default function ExplorerScreen() {
  return (
    // Dùng ScrollView để có thể lướt màn hình lên xuống
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* KHỐI 1: THANH TÌM KIẾM CÓ ICON */}
      <View style={styles.topBar}>
        {/* Nút Location */}
        <TouchableOpacity style={styles.locationBtn}>
          <Ionicons name="location-outline" size={24} color="#333" />
        </TouchableOpacity>

        {/* Khối Search */}
        <View style={styles.searchContainer}>
          <TextInput placeholder="Search for meals or area" style={styles.searchInput} />
          <Ionicons name="search-outline" size={20} color="#888" />
        </View>
      </View>

      {/* KHỐI 2: TOP CATEGORIES (Cuộn ngang) */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Categories</Text>
        <TouchableOpacity>
          <Text style={styles.filterText}>Y Filter</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <TouchableOpacity style={styles.categoryItem}>
          <Image source={{uri: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500'}} style={styles.categoryImg} />
          <Text style={styles.categoryText}>Pizza</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.categoryItem}>
          <Image source={{uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'}} style={styles.categoryImg} />
          <Text style={styles.categoryText}>Burgers</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.categoryItem}>
          <Image source={{uri: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500'}} style={styles.categoryImg} />
          <Text style={styles.categoryText}>Steak</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* KHỐI 3: POPULAR ITEMS  */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Items</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.popularRow}>
        <TouchableOpacity style={styles.card}>
          <Image source={{uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'}} style={styles.cardImg} />
          <Text style={styles.cardTitle}>Food 1</Text>
          <Text style={styles.cardSub}>By Viet Nam</Text>
          <Text style={styles.cardPrice}>1$</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Image source={{uri: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500'}} style={styles.cardImg} />
          <Text style={styles.cardTitle}>Food 2</Text>
          <Text style={styles.cardSub}>By Healthy</Text>
          <Text style={styles.cardPrice}>3$</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  


  topBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 10, 
    marginBottom: 25 
  },
  
  // Nút Location bên trái
  locationBtn: { 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 8, 
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#eee'
  },
  
  
  searchContainer: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#fcfcfc', 
    borderRadius: 8, 
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: '#eee'
  },
  
  // Ô nhập chữ
  searchInput: { 
    flex: 1, 
    fontSize: 16,
    color: '#333'
  },
  // Tiêu đề các phần
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  filterText: { color: '#FFA500', fontWeight: '500' },
  viewAllText: { color: '#FFA500', fontWeight: '500' },
  
  // Danh mục cuộn ngang
  categoryScroll: { marginBottom: 30 },
  categoryItem: { marginRight: 15, alignItems: 'center' },
  categoryImg: { width: 110, height: 75, borderRadius: 10, marginBottom: 8 },
  categoryText: { fontWeight: '600', color: '#444' },
  
  // Card món ăn phổ biến
  popularRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 12, padding: 10, borderWidth: 1, borderColor: '#f0f0f0' },
  cardImg: { width: '100%', height: 110, borderRadius: 8, marginBottom: 10 },
  cardTitle: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  cardSub: { color: '#888', fontSize: 12, marginVertical: 4 },
  cardPrice: { fontWeight: 'bold', fontSize: 16, color: '#333' }
});