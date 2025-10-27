import { FlatList, StyleSheet, Text, View, } from 'react-native'
import React from 'react'
import { iconData } from '@/assets/dataset/iconDataset'


const IconCard = () => {
  return (
    <FlatList 
      data={iconData}
      renderItem={({ item }) => (
        <View style={styles.iconContainer}>
          {item.icon}
          <Text style={styles.name}>{item.name}</Text>
        </View>
      )}
    />
  )
}

export default IconCard

const styles = StyleSheet.create({
    iconContainer:{
        width:75,
        height:75,
        borderRadius:22,
        flexDirection: 'row',
        backgroundColor:'white',
        shadowColor:'#000',
        shadowOffset: {width:0, height:2},
        shadowOpacity:0.25,
        shadowRadius:3.34,
        elevation:5,
        justifyContent:'center',
        alignItems:'center',
        margin:12,
        // marginBottom:10,
        // marginTop:10
        // paddingTop:20,
    },
    name: {
    textAlign: 'center',
    fontSize: 12,
    marginLeft: 10,
    color: 'black',
  }
})