// components/ProductCard.tsx
import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

const ProductCard = ({ image, title, price, oldPrice }: any) => {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} resizeMode="cover" />
      <Text style={styles.title} numberOfLines={2}>{title}</Text>
      <View style={styles.priceRow}>
        {oldPrice && <Text style={styles.oldPrice}>{oldPrice}</Text>}
        <Text style={styles.price}>{price}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { width: 140, margin: 8 },
  image: { width: '100%', height: 150, borderRadius: 8 },
  title: { fontSize: 12, marginTop: 4 },
  priceRow: { flexDirection: 'row', gap: 6 },
  oldPrice: { textDecorationLine: 'line-through', color: '#999' },
  price: { fontWeight: 'bold', color: '#000' },
});

export default ProductCard;
