import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import Cart from '@/components/cart/Cart';
import { SafeAreaView } from 'react-native-safe-area-context';
const explore = () => {
  return (
    <SafeAreaView>

    <View style={styles.container}>
      <AntDesign name="arrow-left" size={20} color="black" style={{marginLeft: 10}}/>
      <Text style={{color:"black", fontSize:20,fontWeight:"bold", alignItems:'center',justifyContent:'space-between'}}>Cart</Text>
      <Text></Text>
    </View>
    <Cart />
    <Cart />
    <Cart />
    <Cart />
    </SafeAreaView>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    paddingTop: 20,
    justifyContent:'space-between',
  }
})