import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
const Cart = () => {
  return (
    <View style={{flexDirection:'row',  marginTop:40, padding:10, borderWidth:1, borderColor:'grey'}}>
      <View ><Image style={{height:150, width:150}}source={require('../../assets/images/main.jpg')} />
      </View>
      <View>
        <Text style={{color:"black", fontSize:20,fontWeight:"bold",marginLeft:60}}>item name</Text>
        <Text style={{color:"black", fontSize:20,fontWeight:"bold",marginLeft:60}}>$100</Text>
        <View style={{flexDirection:'row', justifyContent:'space-between',color:"black",marginLeft:60,marginTop:20,}}>
            <View style={{backgroundColor:'white',paddingHorizontal:15,paddingVertical:10,fontSize:20}}>
                -
            </View>
            <View style={{ padding:15,marginLeft:10,color:""}}>
                1
            </View>
            <View style={{backgroundColor:'white',marginLeft:10,paddingHorizontal:15,paddingVertical:10,fontSize:20 }}>
                +
            </View>
        </View>

      </View>
    </View>
  )
}

export default Cart

const styles = StyleSheet.create({})