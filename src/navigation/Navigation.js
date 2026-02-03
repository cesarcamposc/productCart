import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { use } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ProductsScreen from '../screens/ProductsScreen'
import DetailsScreen from '../screens/DetailsScreen'
import ShoppingCartScreen from '../screens/ShoppingCartScreen'
import { FontAwesome6 } from '@expo/vector-icons'
import { selectNumberOfItems } from '../store/cartSlice'
import { useSelector } from 'react-redux'

const Stack = createNativeStackNavigator();

const Navigation = () => {
    const numberOfItems = useSelector(selectNumberOfItems);

  return (
    <Stack.Navigator >
        <Stack.Screen 
        name="Products" 
        component={ProductsScreen}
        options={({navigation}) =>({
            headerRight: () => (
            <Pressable onPress={() => navigation.navigate('ShoppingCart')} style={{flexDirection:'row', alignItems:'center', gap:5, marginRight:10}}>
                <FontAwesome6 name="cart-shopping" size={24} color="black" />
                <Text style={{fontSize:18, fontWeight: 'bold', color:'blue'}}>{numberOfItems}</Text>
            </Pressable>
            ),
        })}/>
        <Stack.Screen name="Details" component={DetailsScreen}/>
        <Stack.Screen name="ShoppingCart" component={ShoppingCartScreen}/>
    </Stack.Navigator>
  )
}

export default Navigation

const styles = StyleSheet.create({})