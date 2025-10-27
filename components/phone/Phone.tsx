import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import {SafeAreaView} from 'react-native-safe-area-context';
const Phone = () => {
  return (
    <SafeAreaView>

    <View style={styles.container}>
      <AntDesign name="arrow-left" size={20} color="black" style={{marginLeft: 10}}/>
      <Text style={styles.phone}>Phones</Text>
    </View>
    <View>
        <Text style={{fontWeight: 'bold', paddingLeft: 10, marginTop: 20, fontSize: 18,}}>Brands</Text>
    </View>
    </SafeAreaView>
  )
}

export default Phone

const styles = StyleSheet.create({
    container: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: 20,
    },
    phone: {
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 20,
        marginLeft: 150,
        fontWeight: 'bold',
    }
})