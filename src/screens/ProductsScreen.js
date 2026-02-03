import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import products from '../data/products'
import { useSelector, useDispatch } from 'react-redux'
import { productsSlice } from '../store/productsSlice'

const ProductsScreen = ({navigation}) => {
    const dispatch = useDispatch();

    const addedProducts = useSelector((state) => state.products.addedProducts)
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={{ flex: 1 }}>
        <View style={styles.container}>
            <FlatList
                data={products}
                renderItem={({ item }) => (
                    <Pressable onPress={()=>{
                        dispatch(productsSlice.actions.setProducts(item.id));
                        navigation.navigate('Details', { product: item })}} style={styles.itemContainer}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                    </Pressable>
                )}
                keyExtractor={(item) => item.id}
                numColumns={2}
            />
        </View>
    </SafeAreaView>
  )
}

export default ProductsScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'||'#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemContainer: {
        width: '50%',
        padding: 2,
    },
    image: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 20,
    },
})