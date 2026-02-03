import { FlatList, StyleSheet, Text, View, Pressable } from 'react-native'
import React, { use } from 'react'
import cart from '../data/cart'
import CartListItem from '../components/CartListItem'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSelector } from 'react-redux'
import { selectDeliveryFee, selectSubtotal } from '../store/cartSlice'

const ShoppingCartScreen = () => {

  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = useSelector(selectSubtotal);
  const deliveryFee = useSelector(selectDeliveryFee);
  const total = subtotal + deliveryFee;

    const shoppingCartTotals = () => (
      <View style={styles.totalsContainer}>
        <View style={styles.row}>
          <Text style={styles.subTotalTex}>Subtotal: </Text>
          <Text style={styles.subTotalTex}>$ {subtotal}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.deliveryTex}>Delivery: </Text>
          <Text style={styles.deliveryTex}>$ {deliveryFee}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.totalTex}>Total: </Text>
          <Text style={styles.totalTex}>$ {total}</Text>
        </View>
      </View>
    );

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={{ flex: 1 }}>
      <FlatList
        data={cartItems}
        renderItem={({ item }) => <CartListItem cartItem={item} />}
        //keyExtractor={(item) => item.product.id}
        ListFooterComponent={shoppingCartTotals}
      />
      <Pressable style={styles.button} onPress={() => console.log('Checkout pressed')}>
        <Text style={styles.buttonText}>CHECKOUT</Text>
      </Pressable>
    </SafeAreaView>
  );
}

export default ShoppingCartScreen

const styles = StyleSheet.create({
    totalsContainer: {
        margin: 10,
        paddingTop: 10,
        borderTopWidth: 1,
        borderColor: '#696868',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 2,
    },
    subTotalTex: {
        fontSize: 18,
    },
    deliveryTex: {
        fontSize: 18,
    },
    totalTex: {
        fontSize: 20,
        fontWeight: '500',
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