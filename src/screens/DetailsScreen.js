import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import React, { use } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import products from '../data/products'
import { useSelector, useDispatch } from 'react-redux'
import { cartSlice } from '../store/cartSlice'

const DetailsScreen = () => {
    const product = useSelector((state) => state.products.addedProducts); // Example: using the first product

    const dispatch = useDispatch();

    const {width} = useWindowDimensions();

    const addToCart = () => {
        dispatch(cartSlice.actions.addCartItem({product: product}));
    }
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={{ flex: 1 }}>
      <View>
        <ScrollView>
        {/* Image Carousel */}
        <FlatList
          data={product.images}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
          )}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
        />
        <View style={styles.detailsContainer}>
          {/* Title */}
          <Text style={styles.title}>{product.name}</Text>

          {/* Price */}
          <Text style={styles.price}>$ {product.price}</Text>

          {/* Description */}
          <Text style={styles.description}>{product.description}</Text>
        </View>
        </ScrollView>
        {/* Add to Cart Button */}
          <Pressable style={styles.button} onPress={addToCart}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </Pressable>
      </View>
    </SafeAreaView>
  );
}

export default DetailsScreen

const styles = StyleSheet.create({
    detailsContainer: {
        padding: 20,
        bottom: 80,
    },
    title: {
        fontSize: 34,
        fontWeight: '500',
    },
    price: {
        fontSize: 24,
        fontWeight: '600',
        marginVertical: 10,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '400',
    },
    button: {
        position: 'absolute',
        bottom: 20,
        backgroundColor: 'black',
        width: '90%',
        alignSelf: 'center',
        padding: 20,
        borderRadius: 100,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: '600',
    },
})