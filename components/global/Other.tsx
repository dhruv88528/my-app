import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native'
const Other = () => {
  return (
    <ScrollView horizontal={true} style={{marginTop:20,}}>

    <View>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'black', paddingLeft: 10, }}>Others buy</Text>
      <View style={styles.imageContainer}>
        <View>

        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXrmbEEUOzvUm5sSXoEL0gjmTUutwQSDqKpg&s' }}
         style={{ width: 100, height: 100 }} />
         </View>
        <View>

        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXrmbEEUOzvUm5sSXoEL0gjmTUutwQSDqKpg&s' }}
         style={{ width: 100, height: 100 }} />
         </View>
        <View>

        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXrmbEEUOzvUm5sSXoEL0gjmTUutwQSDqKpg&s' }}
         style={{ width: 100, height: 100 }} />
         </View>
        <View>

        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXrmbEEUOzvUm5sSXoEL0gjmTUutwQSDqKpg&s' }}
         style={{ width: 100, height: 100 }} />
         </View>
        <View>

        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXrmbEEUOzvUm5sSXoEL0gjmTUutwQSDqKpg&s' }}
         style={{ width: 100, height: 100 }} />
         </View>
      </View>
    </View>
         </ScrollView>
  )
}

export default Other

const styles = StyleSheet.create({
    imageContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        padding:10,
        marginTop:10,
        gap:20,
    }
})