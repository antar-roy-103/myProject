/* eslint-disable react-native/no-inline-styles */
// src/screens/ProductDetailsScreen.js
import { useRoute } from '@react-navigation/native';
import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  LayoutAnimation,
  UIManager,
} from 'react-native';

const { width } = Dimensions.get('window');

if (UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ProductDetailScreen() {
  const product: any = useRoute().params;
  console.log({ product });
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // selections
  const [selectedColor, setSelectedColor] = useState(product.colors[0].id);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.find((s: { available: any }) => s.available)?.id ||
      product.sizes[0].id,
  );

  // accordion state with animated height
  const [openAcc, setOpenAcc] = useState({
    productDetails: true,
    additionalInfo: false,
  });
  const animatedHeights = {
    productDetails: useRef(new Animated.Value(0)).current,
    additionalInfo: useRef(new Animated.Value(0)).current,
  };
  const contentHeights = useRef({
    productDetails: 0,
    additionalInfo: 0,
  }).current;

  useEffect(() => {
    // open first accordion initially
    animateTo('productDetails', openAcc.productDetails);
  }, []);

  type OpenAccKey = keyof typeof openAcc;
  function toggleAccordion(key : OpenAccKey) {
    const newState = !openAcc[key];
    setOpenAcc(s => ({ ...s, [key]: newState }));
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    animateTo(key, newState);
  }

   type contentHeightskey = keyof typeof contentHeights;
  function animateTo(key: contentHeightskey, open: any) {
    const toValue = open ? contentHeights[key] : 0;
    Animated.timing(animatedHeights[key], {
      toValue,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }

  function onContentLayout(key : contentHeightskey, e : any) {
    const h = e.nativeEvent.layout.height;
    contentHeights[key] = h;
    // if initially open, set its animated value
    if (openAcc[key]) {
      animatedHeights[key].setValue(h);
    }
  }

  // image carousel render
  function renderImage(item : any) {
    return (
      <Image source={item} style={styles.productImage} resizeMode="cover" />
    );
  }

  // similar item render
  function renderSmallCard( item : any) {
    return (
        
      <View style={styles.smallCard}>
        <Image source={item.image} style={styles.smallCardImage} />
        <Text style={styles.smallCardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.smallCardPrice}>{item.price || item.price}</Text>
        <TouchableOpacity style={styles.smallCardBtn}>
          <Text style={{ color: '#6f42c1' }}>Add to Bag</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // reviews render
  function renderReview( item : any) {
    return (
      <View style={styles.reviewCard}>
        <View style={styles.reviewHeader}>
          <View style={styles.ratingBadge}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              {item.rating}
            </Text>
          </View>
          <View style={{ marginLeft: 10 }}>
            <Text style={{ fontWeight: '700' }}>{item.name}</Text>
            <Text style={{ color: '#666', fontSize: 12 }}>{item.time}</Text>
          </View>
        </View>
        <Text style={{ marginTop: 8, color: '#333' }}>{item.text}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Text style={{ fontSize: 18 }}>{'←'}</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ marginRight: 12 }}>🔍</Text>
            <Text style={{ marginRight: 12 }}>♡</Text>
            <Text>🛒</Text>
          </View>
        </View>

        {/* Image Carousel */}
        <View style={{ height: 420 }}>
          <FlatList
            data={product.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            renderItem={renderImage}
            keyExtractor={(_, i) => i.toString()}
            onMomentumScrollEnd={ev => {
              const idx = Math.round(ev.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(idx);
            }}
          />

          {/* pagination dots */}
          <View style={styles.dotsContainer}>
            {product.images.map((_: any, i: React.Key | null | undefined) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    opacity: i === activeImageIndex ? 1 : 0.3,
                    width: i === activeImageIndex ? 18 : 8,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Info */}
        <View style={styles.container}>
          <Text style={styles.productMeta}>
            Product Code: {product.code} | {product.shipping}
          </Text>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.oldPrice}>{product.oldPrice}</Text>
            <Text style={styles.newPrice}>{product.price}</Text>
            <Text style={styles.discount}>{product.discount}</Text>
          </View>

          {/* Colors */}
          <Text style={styles.sectionLabel}>Colour</Text>
          <View style={styles.colorRow}>
            {product.colors.map((c: any) => {
              const selected = selectedColor === c.id;
              return (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.colorCircleWrap]}
                  onPress={() => setSelectedColor(c.id)}
                >
                  <View
                    style={[
                      styles.colorCircle,
                      {
                        backgroundColor: c.hex,
                        borderColor: selected ? '#000' : '#ddd',
                        borderWidth: selected ? 2 : 1,
                      },
                    ]}
                  />
                  <Text style={{ fontSize: 10, marginTop: 4 }}>{c.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Sizes */}
          <Text style={[styles.sectionLabel, { marginTop: 12 }]}>
            Select Size
          </Text>
          <View style={styles.sizesRow}>
            {product.sizes.map((s: any) => {
              const selected = selectedSize === s.id;
              return (
                <TouchableOpacity
                  key={s.id}
                  onPress={() => s.available && setSelectedSize(s.id)}
                  style={[
                    styles.sizeBox,
                    !s.available && styles.sizeBoxDisabled,
                    selected && styles.sizeBoxSelected,
                  ]}
                >
                  <Text
                    style={
                      !s.available
                        ? { color: '#999' }
                        : selected
                        ? { color: '#fff' }
                        : { color: '#333' }
                    }
                  >
                    {s.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.buyNowBtn}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Buy Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addToBagBtn}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>
                Add to Bag
              </Text>
            </TouchableOpacity>
          </View>

          {/* Delivery & Services */}
          <View style={styles.delivery}>
            <Text style={{ fontWeight: '700' }}>Delivery & Services</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 8,
              }}
            >
              <Text numberOfLines={1}>Chakdaha - West Bengal 741... </Text>
              <TouchableOpacity>
                <Text style={{ color: '#6f42c1' }}>Change</Text>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: 10 }}>
              {product.guarantee.map((g: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, idx: React.Key | null | undefined) => (
                <View key={idx} style={{ flexDirection: 'row', marginTop: 6 }}>
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: '#6f42c1',
                      marginTop: 6,
                    }}
                  />
                  <Text style={{ marginLeft: 8 }}>{g}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Accordions */}
          <TouchableOpacity
            onPress={() => toggleAccordion('productDetails')}
            style={styles.accHeader}
          >
            <Text style={{ fontWeight: '700' }}>Product Details</Text>
            <Text>{openAcc.productDetails ? '−' : '+'}</Text>
          </TouchableOpacity>
          <Animated.View
            style={{
              overflow: 'hidden',
              height: animatedHeights.productDetails,
            }}
          >
            <View
              onLayout={e => onContentLayout('productDetails', e)}
              style={{ paddingBottom: 12 }}
            >
              {product.description.map((d: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, i: React.Key | null | undefined) => (
                <Text key={i} style={styles.accText}>
                  • {d}
                </Text>
              ))}
            </View>
          </Animated.View>

          <TouchableOpacity
            onPress={() => toggleAccordion('additionalInfo')}
            style={styles.accHeader}
          >
            <Text style={{ fontWeight: '700' }}>Additional Info</Text>
            <Text>{openAcc.additionalInfo ? '−' : '+'}</Text>
          </TouchableOpacity>
          <Animated.View
            style={{
              overflow: 'hidden',
              height: animatedHeights.additionalInfo,
            }}
          >
            <View
              onLayout={e => onContentLayout('additionalInfo', e)}
              style={{ paddingBottom: 12 }}
            >
              <Text style={styles.accText}>
                Color & Wash Care: Gentle machine wash or dry clean recommended.
              </Text>
              <Text style={styles.accText}>
                Fabric: Georgette blend with embroidered motifs.
              </Text>
            </View>
          </Animated.View>

          {/* Offers */}
          <View style={styles.offerBox}>
            <Text style={{ fontWeight: '700' }}>Only Offer</Text>
            <Text style={{ marginTop: 6 }}>{product.offers}</Text>
          </View>

          {/* Similar Products Carousel */}
          <Text style={[styles.sectionLabel, { marginTop: 10 }]}>
            Similar Products
          </Text>
          <FlatList
            data={product.similarProducts}
            horizontal
            keyExtractor={i => i.id}
            showsHorizontalScrollIndicator={false}
            renderItem={renderSmallCard}
            contentContainerStyle={{ paddingVertical: 8 }}
          />

          {/* Recently Viewed */}
          <Text style={[styles.sectionLabel, { marginTop: 12 }]}>
            Recently Viewed
          </Text>
          <FlatList
            data={product.recentlyViewed}
            horizontal
            keyExtractor={i => i.id}
            renderItem={renderSmallCard}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 8 }}
          />

          {/* Ratings & Reviews */}
          <View style={{ marginTop: 16 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={styles.avgBadge}>
                  <Text style={{ color: '#fff', fontWeight: '700' }}>
                    {product.reviews.average}
                  </Text>
                </View>
                <View style={{ marginLeft: 8 }}>
                  <Text style={{ fontWeight: '700' }}>
                    {product.reviews.totalRatings} ratings
                  </Text>
                  <Text style={{ color: '#666', fontSize: 12 }}>
                    {product.reviews.totalReviews} reviews
                  </Text>
                </View>
              </View>
              <TouchableOpacity>
                <Text style={{ color: '#6f42c1' }}>
                  View all {product.reviews.totalReviews} reviews
                </Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={product.reviews.list}
              keyExtractor={i => i.id}
              renderItem={renderReview}
              scrollEnabled={false}
              contentContainerStyle={{ paddingTop: 10 }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 40 },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },
  productImage: { width, height: 420 },
  dotsContainer: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginRight: 8,
    opacity: 0.4,
  },
  productMeta: { fontSize: 12, color: '#666' },
  title: { fontSize: 18, fontWeight: '700', marginTop: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  oldPrice: {
    textDecorationLine: 'line-through',
    color: '#999',
    marginRight: 8,
  },
  newPrice: { fontWeight: '700', marginRight: 8, fontSize: 16 },
  discount: { color: '#6f42c1', fontWeight: '700' },
  sectionLabel: { marginTop: 12, fontWeight: '700' },
  colorRow: { flexDirection: 'row', marginTop: 8, alignItems: 'center' },
  colorCircleWrap: { alignItems: 'center', marginRight: 14 },
  colorCircle: { width: 36, height: 36, borderRadius: 18 },
  sizesRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  sizeBox: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  sizeBoxDisabled: { backgroundColor: '#f3f3f3', borderColor: '#eee' },
  sizeBoxSelected: { backgroundColor: '#6f42c1', borderColor: '#6f42c1' },
  actionRow: { flexDirection: 'row', marginTop: 12 },
  buyNowBtn: {
    flex: 1,
    backgroundColor: '#0b8787',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  addToBagBtn: {
    flex: 1,
    backgroundColor: '#6f42c1',
    padding: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  delivery: { marginTop: 14, paddingVertical: 10 },
  accHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  accText: { color: '#333', marginTop: 6, lineHeight: 18 },
  offerBox: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f9f6ff',
    borderRadius: 8,
  },
  smallCard: { width: 140, marginRight: 12, backgroundColor: '#fff' },
  smallCardImage: { width: 140, height: 140, borderRadius: 8 },
  smallCardTitle: { fontSize: 13, marginTop: 6 },
  smallCardPrice: { marginTop: 4, fontWeight: '700' },
  smallCardBtn: {
    marginTop: 8,
    alignItems: 'center',
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
  },
  avgBadge: { backgroundColor: '#2ecc71', padding: 8, borderRadius: 8 },
  reviewCard: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#fafafa',
    borderRadius: 8,
  },
  reviewHeader: { flexDirection: 'row', alignItems: 'center' },
  ratingBadge: {
    backgroundColor: '#6f42c1',
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
