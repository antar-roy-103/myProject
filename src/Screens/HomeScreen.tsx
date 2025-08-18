/* eslint-disable react-native/no-inline-styles */
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../Interface/Nevigate';
import { banners, productData } from '../Data/HomePageData';
import ProductCard from '../Component/Pages/ProductCard';
import { clearUser } from '../Storage/Redux/Slice/userSlice';
import { useAuth } from '../Context/AuthContext';
type AuthNavProp = NativeStackNavigationProp<RootStackParamList>;

const categories = [
  { id: 1, name: 'SAREE', image: require('../../assets/Image/e.png') },
  { id: 2, name: 'SHIRT', image: require('../../assets/Image/e.png') },
  { id: 3, name: 'PANT', image: require('../../assets/Image/e.png') },
  { id: 4, name: 'KURTI', image: require('../../assets/Image/e.png') },
  { id: 5, name: 'JEANS', image: require('../../assets/Image/e.png') },
  { id: 6, name: 'T-SHIRT', image: require('../../assets/Image/e.png') },
  { id: 7, name: 'CO-ORDS', image: require('../../assets/Image/e.png') },
  { id: 8, name: 'ETHNICS', image: require('../../assets/Image/e.png') },
  { id: 9, name: 'DRESSES', image: require('../../assets/Image/e.png') },
];

const { width } = Dimensions.get('window');
const Section = ({ title, data, showAddToCart = false }: any) => {
  const navigation = useNavigation();

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <FlatList
        data={data}
        horizontal
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ProductDetailScreen', { product: item })
            }
          >
            <ProductCard {...item} />
            {showAddToCart && (
              <TouchableOpacity style={styles.cartBtn}>
                <Text style={styles.cartText}>Add to cart</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};
const HomeScreen = () => {
  const { logout } = useAuth();
  const scrollRef = useRef(null);
  const dispatch = useDispatch();
  const navigation = useNavigation<AuthNavProp>();
  const [activeIndex, setActiveIndex] = useState(0);
  const handleScroll = (event: any) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(slide);
  };
  const handleLogout = () => {
    Alert.alert(
      'Logout Confirmation',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            dispatch(clearUser());
            navigation.reset({
              index: 2,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ],
      { cancelable: true },
    );
  };
  return (
    <ScrollView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.imageContainer}>
        <View style={styles.topBar}>
          <Image
            source={require('../../assets/Image/logo.jpeg')}
            style={styles.logo}
          />
          <View style={styles.iconRow}>
            <TouchableOpacity onPress={handleLogout}>
              <Image
                source={require('../../assets/Image/ft-acct.png')}
                style={styles.icon}
              />
            </TouchableOpacity>
            {/* <Text >Login</Text> */}
            <Image
              source={require('../../assets/Image/wist.png')}
              style={styles.icon}
            />
            <Image
              source={require('../../assets/Image/ft-bag.png')}
              style={styles.icon}
            />
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search Product..."
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Image
              source={require('../../assets/Image/search.png')}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Location */}
      <View style={styles.locationRow}>
        <View style={styles.location}>
          <Image
            source={require('../../assets/Image/x.png')}
            style={styles.homeIcon}
          />
          <Text style={styles.locationText}>Location not set</Text>
          <TouchableOpacity>
            <Text style={styles.deliveryLink}>
              Select delivery location &gt;
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Scroll */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.categoryItem}>
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={styles.categoryText}>{item.name}</Text>
          </View>
        )}
      />

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.carousel}
      >
        {banners.map(img => (
          <Image key={img.id} source={img.image} style={styles.bannerImg} />
        ))}
      </ScrollView>
      {/* Dots */}
      <View style={styles.dots}>
        {banners.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              activeIndex === i && { backgroundColor: '#c00', width: 20 },
            ]}
          />
        ))}
      </View>
      <Section title="RECENTLY VIEWED" data={productData.recentlyViewed} />
      <Section
        title="TRENDING THIS WEEK"
        data={productData.trending}
        showAddToCart
      />
      <Section title="FASHION STORIES" data={productData.fashionStories} />
      <Section title="MOST POPULAR DEALS" data={productData.popularDeals} />
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imageContainer: {
    paddingBottom: 30,
    backgroundColor: '#f7f7f7',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  logo: { width: 130, height: 50, resizeMode: 'contain' },
  iconRow: { flexDirection: 'row', gap: 5 },
  icon: { width: 20, height: 20, marginLeft: 15, resizeMode: 'contain' },
  homeIcon: { width: 20, height: 20, marginRight: 10, resizeMode: 'contain' },
  searchContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    overflow: 'hidden',
  },
  searchInput: { flex: 1, paddingHorizontal: 10 },
  searchButton: {
    backgroundColor: '#f78f1e',
    paddingRight: 15,
    justifyContent: 'center',
  },

  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
  },
  location: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  locationText: { marginRight: 5 },
  deliveryLink: { color: '#268fdfff', fontWeight: 'bold' },

  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  categoryImage: {
    width: 60,
    height: 60,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  categoryText: { fontSize: 12, marginTop: 5, textAlign: 'center' },

  banner: {
    marginHorizontal: 15,
    marginVertical: 20,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f7f7f7',
  },
  bannerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  bannerTextContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  bannerOffer: { fontSize: 16, color: '#c00' },

  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 5,
  },
  carousel: {
    marginTop: 10,
  },
  bannerImg: {
    width: width / 1.05,
    height: 200,
    borderRadius: 10,
    margin: 10,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  section: { marginVertical: 12, paddingLeft: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  cartBtn: {
    borderColor: '#6e6e6eff',
    borderWidth: 1,
    paddingVertical: 4,
    marginHorizontal: 8,
    borderRadius: 5,
    marginTop: 4,
  },
  cartText: {
    color: '#026fe3ff',
    textAlign: 'center',
    fontSize: 14,
  },
});

export default HomeScreen;
