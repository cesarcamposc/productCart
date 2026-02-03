import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { Feather } from '@expo/vector-icons'
import { cartSlice } from '../store/cartSlice'
import { useDispatch } from 'react-redux'

const CartListItem = ({cartItem}) => {

    const dispatch = useDispatch();

    const decreaseQuantity = () => {
        // Logic to decrease quantity
        dispatch(cartSlice.actions.updateQuantity({
            id: cartItem.product.id,
            quantity: cartItem.quantity - 1,
        }));
        console.log('Decrease quantity for:', cartItem.product.name);
    }

    const increaseQuantity = () => {
        // Logic to increase quantity
        dispatch(cartSlice.actions.updateQuantity({
            id: cartItem.product.id,
            quantity: cartItem.quantity + 1,
        }));
        console.log('Increase quantity for:', cartItem.product.name);
    }
  return (
    <View style={styles.container}>
      <Image source={{ uri: cartItem.product.image }} style={styles.image} />
      <View style={styles.contentContainer}>
        <Text style={styles.name}>{cartItem.product.name}</Text>
        <Text style={styles.size}>Size: {cartItem.size}</Text>
        <View style={styles.footer}>
            <Feather 
            name="minus-circle" 
            size={24} 
            color="red" 
            onPress={decreaseQuantity}/>
            <Text style={styles.quantity}>{cartItem.quantity}</Text>
            <Feather 
            name="plus-circle" 
            size={24} 
            color="red" 
            onPress={increaseQuantity}/>
            <Text style={styles.itemTotal}>$ {cartItem.product.price * cartItem.quantity}.0</Text>
        </View>
        
      </View>
    </View>
  )
}

export default CartListItem

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginVertical: 10,
        marginHorizontal: 20,
        padding: 10,
        borderWidth: 1,
        borderColor: '#d1d1d1',
        borderRadius: 10,
        backgroundColor: 'white',
    },
    image: {
        width: '50%',
        aspectRatio: 1,
        borderRadius: 10,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'space-between',
        marginLeft: 15,
    },
    name: {
        fontSize: 18,
        fontWeight: '500',
    },
    size: {
        fontSize: 16,
        color: 'gray',
        marginVertical: 5,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    quantity: {
        fontSize: 18,
        fontWeight: '500',
        marginHorizontal: 10,
    },
    itemTotal: {
        fontSize: 18,
        fontWeight: '600',
    },
})